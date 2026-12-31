import { NextResponse } from "next/server";
import { websiteUrl } from "@/lib/websiteUrl";
import { Resend } from "resend";
import { createRateLimiter, escapeHtml, getClientIp } from "@/lib/rateLimit";

const scansPerIp = createRateLimiter({ limit: 10, windowMs: 10 * 60_000 });

type PageSpeedResult = {
  lighthouseResult?: {
    runtimeError?: { code?: string };
    categories?: Record<string, { score?: number | null }>;
    audits?: Record<string, { displayValue?: string }>;
  };
};

export async function GET(request: Request) {
  if (!scansPerIp(getClientIp(request))) {
    return NextResponse.json(
      { error: "Too many scans. Please wait a few minutes before trying again." },
      { status: 429 },
    );
  }

  const targetUrl = websiteUrl(new URL(request.url).searchParams.get("url") ?? "");
  if (!targetUrl) {
    return NextResponse.json({ error: "Please enter a valid website, such as example.com." }, { status: 400 });
  }

  const configuredKey = process.env.GOOGLE_PSI_API_KEY?.trim();
  const apiKey = configuredKey === "your_google_psi_api_key_here" ? undefined : configuredKey;
  const psiUrl = new URL("https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed");
  psiUrl.searchParams.set("url", targetUrl);
  psiUrl.searchParams.append("category", "performance");
  psiUrl.searchParams.append("category", "seo");
  psiUrl.searchParams.set("strategy", "mobile");
  if (apiKey) psiUrl.searchParams.set("key", apiKey);

  const scanFailed = () => NextResponse.json(
    { error: "We couldn’t measure this site. Please try again." },
    { status: 503 },
  );

  try {
    const response = await fetch(psiUrl, {
      cache: "no-store",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(60_000)]),
    });

    if (!response.ok) {
      console.warn("PageSpeed Insights returned HTTP", response.status);
      return scanFailed();
    }

    const data: PageSpeedResult = await response.json();
    const lighthouse = data.lighthouseResult;
    const performance = lighthouse?.categories?.performance?.score;
    const seo = lighthouse?.categories?.seo?.score;
    if (
      lighthouse?.runtimeError ||
      typeof performance !== "number" || !Number.isFinite(performance) ||
      performance < 0 || performance > 1 ||
      typeof seo !== "number" || !Number.isFinite(seo) || seo < 0 || seo > 1
    ) {
      return scanFailed();
    }

    const performanceScore = Math.round(performance * 100);
    const seoScore = Math.round(seo * 100);
    const metrics = {
      lcp: lighthouse?.audits?.["largest-contentful-paint"]?.displayValue ?? "Unavailable",
      tbt: lighthouse?.audits?.["total-blocking-time"]?.displayValue ?? "Unavailable",
      cls: lighthouse?.audits?.["cumulative-layout-shift"]?.displayValue ?? "Unavailable",
      speedIndex: lighthouse?.audits?.["speed-index"]?.displayValue ?? "Unavailable",
    };

    return NextResponse.json({
      performance: performanceScore,
      seo: seoScore,
      metrics,
    });
  } catch {
    return scanFailed();
  }
}

const auditEmailsPerIp = createRateLimiter({ limit: 3, windowMs: 10 * 60_000 });
const auditEmailsPerRecipient = createRateLimiter({ limit: 2, windowMs: 60 * 60_000 });

const emailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string" && typeof value !== "number") return "";
  return String(value).replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLength);
}

function cleanScore(value: unknown): number | null {
  if (typeof value !== "number") return null;
  const score = value;
  return Number.isFinite(score) && score >= 0 && score <= 100 ? Math.round(score) : null;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (!auditEmailsPerIp(ip)) {
    return NextResponse.json(
      { error: "Too many audit requests. Please wait a few minutes before trying again." },
      { status: 429 },
    );
  }

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const input = body as Record<string, unknown>;

  const email = cleanText(input.email, 254).toLowerCase();
  if (!email || !emailPattern.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address to receive the summary." }, { status: 400 });
  }

  const url = typeof input.url === "string" && websiteUrl(input.url);
  if (!url) {
    return NextResponse.json({ error: "Please enter a valid website." }, { status: 400 });
  }

  const performance = cleanScore(input.performance);
  const seo = cleanScore(input.seo);
  if (performance === null || seo === null || input.isSimulated === true) {
    return NextResponse.json({ error: "Run the audit before requesting the summary." }, { status: 400 });
  }

  if (!auditEmailsPerRecipient(email)) {
    return NextResponse.json(
      { error: "Too many requests for this address. Please try again in an hour." },
      { status: 429 },
    );
  }

  const name = cleanText(input.name, 100) || "there";
  const goal = cleanText(input.goal, 120) || "growing your website";
  const rawMetrics = input.metrics && typeof input.metrics === "object" ? (input.metrics as Record<string, unknown>) : {};
  const metric = (key: string) => escapeHtml(cleanText(rawMetrics[key], 40) || "Unavailable");

  const emailFailed = () => NextResponse.json({
    success: false,
    emailSent: false,
    error: "We couldn’t send the email. Your results are still available here.",
  }, { status: 503 });

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.warn("[Audit API] RESEND_API_KEY is not configured. Audit email skipped.");
    return emailFailed();
  }

  try {
    const resend = new Resend(resendApiKey);
    const { data: receipt, error: resendError } = await resend.emails.send({
      from: process.env.AUDIT_FROM_EMAIL || "Injaazh Global <onboarding@resend.dev>",
      to: email,
      subject: `Your website performance audit: ${new URL(url).hostname}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #6324FC;">Website Performance Audit</h2>
          <p>Hi ${escapeHtml(name)},</p>
          <p>Here are the key results of the performance audit for <strong>${escapeHtml(url)}</strong>:</p>

          <div style="display: flex; gap: 20px; margin: 20px 0;">
            <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; text-align: center; flex: 1;">
              <div style="font-size: 24px; font-weight: bold; color: ${performance > 80 ? "#22c55e" : "#eab308"};">${performance}</div>
              <div style="font-size: 12px; color: #666;">Performance</div>
            </div>
            <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; text-align: center; flex: 1;">
              <div style="font-size: 24px; font-weight: bold; color: ${seo > 80 ? "#22c55e" : "#eab308"};">${seo}</div>
              <div style="font-size: 12px; color: #666;">SEO Score</div>
            </div>
          </div>

          <h3>Technical Deep-Dive:</h3>
          <ul>
            <li><strong>LCP (Load Speed):</strong> ${metric("lcp")}</li>
            <li><strong>Total Blocking Time:</strong> ${metric("tbt")}</li>
            <li><strong>Visual Stability (CLS):</strong> ${metric("cls")}</li>
          </ul>

          <p style="background: #6324FC; color: white; padding: 15px; border-radius: 8px; text-align: center;">
            <strong>Speed Index: ${metric("speedIndex")}</strong>
          </p>

          <p>Based on your goal of <strong>"${escapeHtml(goal)}"</strong>, we recommend optimizing your Core Web Vitals to improve conversion rates.</p>
          <hr />
          <p style="font-size: 12px; color: #999;">Injaazh Global - Modern Agency Solutions. You received this email because this address was entered in the audit form on injaazh.com.</p>
        </div>
      `,
    });

    if (resendError || !receipt?.id) {
      console.error("[Audit API] Email provider rejected the audit summary.");
      return emailFailed();
    }
    return NextResponse.json({ success: true, emailSent: true });
  } catch {
    console.warn("[Audit API] Email provider error; audit email skipped.");
    return emailFailed();
  }
}
