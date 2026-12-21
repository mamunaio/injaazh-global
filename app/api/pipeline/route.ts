import { attemptDelivery, openPipeline, saveLead, validateLead } from "@/lib/pipeline.mjs";
import { createRateLimiter, getClientIp } from "@/lib/rateLimit";

export const runtime = "nodejs";

const allowRequest = createRateLimiter({ limit: 5, windowMs: 10 * 60_000 });

export async function POST(request: Request) {
  if (!allowRequest(getClientIp(request))) {
    return Response.json(
      { error: "Too many inquiries. Please wait a few minutes before trying again." },
      { status: 429 },
    );
  }

  const input = await request.json().catch(() => null);
  const lead = validateLead(input);
  if (!lead) {
    return Response.json({ error: "Please check your name, email, and inquiry details." }, { status: 400 });
  }

  try {
    const db = openPipeline();
    try {
      const saved = saveLead(db, lead);
      if (saved.duplicate) {
        return Response.json({ received: true, duplicate: true });
      }

      let delivery = "pending";
      try {
        delivery = (await attemptDelivery(db, saved.id)) ?? "pending";
      } catch {
        console.error("[Pipeline] Lead saved; delivery state could not be updated", { id: saved.id });
      }

      return Response.json({ received: true, duplicate: false, delivery }, { status: 201 });
    } finally {
      db.close();
    }
  } catch {
    console.error("[Pipeline] Could not save lead");
    return Response.json({ error: "We could not save your inquiry. Please try again." }, { status: 503 });
  }
}
