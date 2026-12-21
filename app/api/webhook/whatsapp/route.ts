import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

/**
 * WhatsApp (Meta Cloud API) webhook: subscription verification and event intake.
 * Secrets and message contents are never logged.
 */

export const runtime = "nodejs";

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  // Must match the Verify Token set in the Meta Developer Portal.
  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN;
  if (!verifyToken) {
    console.error("[WhatsApp] WHATSAPP_VERIFY_TOKEN is not configured.");
    return new Response("Webhook is not configured", { status: 503 });
  }

  if (!mode || !token || !challenge) {
    return new Response("Bad Request", { status: 400 });
  }

  if (mode !== "subscribe" || !safeEqual(token, verifyToken)) {
    console.warn("[WhatsApp] Webhook verification failed.");
    return new Response("Forbidden", { status: 403 });
  }

  // Meta sends a numeric challenge; refuse anything else so the endpoint cannot reflect markup.
  if (!/^[0-9A-Za-z_-]{1,256}$/.test(challenge)) {
    return new Response("Bad Request", { status: 400 });
  }

  console.log("[WhatsApp] Webhook verified.");
  return new Response(challenge, {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export async function POST(req: NextRequest) {
  // Meta signs each event with the app secret: X-Hub-Signature-256: sha256=<hex HMAC of the raw body>.
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  if (!appSecret) {
    console.error("[WhatsApp] WHATSAPP_APP_SECRET is not configured; refusing unsigned events.");
    return NextResponse.json({ error: "Webhook is not configured" }, { status: 503 });
  }

  const rawBody = await req.text();
  const signature = req.headers.get("x-hub-signature-256") ?? "";
  const expected = "sha256=" + createHmac("sha256", appSecret).update(rawBody, "utf8").digest("hex");
  if (!safeEqual(signature, expected)) {
    console.warn("[WhatsApp] Rejected event with an invalid signature.");
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Log only non-personal metadata; message text and phone numbers stay out of the logs.
  const entries = (body as { entry?: { changes?: { field?: string }[] }[] })?.entry;
  const fields = Array.isArray(entries)
    ? entries.flatMap((entry) => (Array.isArray(entry?.changes) ? entry.changes.map((change) => change?.field ?? "unknown") : []))
    : [];
  console.log("[WhatsApp] Event received", { changes: fields.length, fields: [...new Set(fields)] });

  return NextResponse.json({ status: "success" }, { status: 200 });
}
