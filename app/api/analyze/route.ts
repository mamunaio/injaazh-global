import { NextResponse } from "next/server";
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

  const suppliedUrl = new URL(request.url).searchParams.get("url");
  if (!suppliedUrl) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 });
  }

  let targetUrl: string;
  try {
    const target = new URL(suppliedUrl);
    if (!["http:", "https:"].includes(target.protocol) || target.username || target.password) {
      return NextResponse.json({ error: "Enter a public HTTP or HTTPS URL without credentials." }, { status: 400 });
    }
    targetUrl = target.href;
  } catch {
    return NextResponse.json({ error: "Enter a valid HTTP or HTTPS URL." }, { status: 400 });
  }

  const configuredKey = process.env.GOOGLE_PSI_API_KEY?.trim();
  const apiKey = configuredKey === "your_google_psi_api_key_here" ? undefined : configuredKey;
  const psiUrl = new URL("https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed");
  psiUrl.searchParams.set("url", targetUrl);
  psiUrl.searchParams.append("category", "performance");
  psiUrl.searchParams.append("category", "seo");
  psiUrl.searchParams.set("strategy", "mobile");
  if (apiKey) psiUrl.searchParams.set("key", apiKey);

  const fallback = (reason: string) =>
    NextResponse.json({ ...generateFallbackData(targetUrl), message: reason });

  try {
    const response = await fetch(psiUrl, {
      cache: "no-store",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(60_000)]),
    });

    if (!response.ok) {
      console.warn("PageSpeed Insights returned HTTP", response.status);
      if (response.status === 429) {
        return fallback(apiKey
          ? "Google PageSpeed Insights has reached its request quota. Try again later for live measurements."
          : "Google PageSpeed Insights has reached its unauthenticated request quota. A configured API key with available quota is needed for live measurements.");
      }
      if ([401, 403].includes(response.status)) {
        return fallback("Google PageSpeed Insights denied access. Live measurements require an enabled API and a valid API key.");
      }
      return fallback("Google PageSpeed Insights could not complete this scan. Try again later or check that the URL is publicly reachable.");
    }

    const data: PageSpeedResult = await response.json();
    const lighthouse = data.lighthouseResult;
    const performance = lighthouse?.categories?.performance?.score;
    const seo = lighthouse?.categories?.seo?.score;
    if (
      lighthouse?.runtimeError ||
      typeof performance !== "number" || !Number.isFinite(performance) ||
      typeof seo !== "number" || !Number.isFinite(seo)
    ) {
      return fallback("Google PageSpeed Insights did not return complete measurements for this URL.");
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
      roiPotential: (performanceScore < 50 ? 4.8 : performanceScore < 80 ? 3.2 : 1.5).toFixed(1),
      gapsFound: Math.floor((100 - seoScore) / 5) + (performanceScore < 70 ? 5 : 2),
      metrics,
      isSimulated: false,
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return fallback(timedOut
      ? "Google PageSpeed Insights did not respond in time. Try again for live measurements."
      : "Google PageSpeed Insights is temporarily unavailable. Try again for live measurements.");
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
  const score = typeof value === "number" ? value : Number(value);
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
    return NextResponse.json({ error: "Please enter a valid email address to receive the audit report." }, { status: 400 });
  }

  let url: string;
  try {
    const parsed = new URL(cleanText(input.url, 2048));
    if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) throw new Error();
    url = parsed.href;
  } catch {
    return NextResponse.json({ error: "Enter a valid HTTP or HTTPS URL." }, { status: 400 });
  }

  const performance = cleanScore(input.performance);
  const seo = cleanScore(input.seo);
  if (performance === null || seo === null) {
    return NextResponse.json({ error: "Run the audit before requesting the report." }, { status: 400 });
  }

  if (!auditEmailsPerRecipient(email)) {
    return NextResponse.json(
      { error: "Too many report requests for this address. Please try again in an hour." },
      { status: 429 },
    );
  }

  // Treat the numbers as measured only when the scan explicitly said so.
  const isEstimate = input.isSimulated !== false;
  const name = cleanText(input.name, 100) || "there";
  const goal = cleanText(input.goal, 120) || "growing your website";
  const roiValue = Number(input.roi);
  const roi = Number.isFinite(roiValue) && roiValue >= 0 && roiValue <= 100 ? roiValue.toFixed(1) : "N/A";
  const rawMetrics = input.metrics && typeof input.metrics === "object" ? (input.metrics as Record<string, unknown>) : {};
  const metric = (key: string) => escapeHtml(cleanText(rawMetrics[key], 40) || "N/A");

  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.AUDIT_FROM_EMAIL || process.env.RESEND_FROM_EMAIL;
  if (!resendApiKey || !fromEmail) {
    console.warn("[Audit API] RESEND_API_KEY or RESEND_FROM_EMAIL is not configured. Audit email skipped.");
    return NextResponse.json({ success: true, emailSent: false, message: "Audit completed. Email delivery is not configured." });
  }

  let emailSent = false;
  try {
    const resend = new Resend(resendApiKey);
    const { error: resendError } = await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: `${isEstimate ? "Estimated website performance" : "Your website performance audit"}: ${new URL(url).hostname}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #6324FC;">${isEstimate ? "Website Performance Estimate" : "Website Performance Audit"}</h2>
          <p>Hi ${escapeHtml(name)},</p>
          ${isEstimate
            ? `<p>We could not get live measurements for <strong>${escapeHtml(url)}</strong>. The scores and metrics below are simulated estimates, not measurements of your site.</p>`
            : `<p>Here are the results of a single mobile scan of <strong>${escapeHtml(url)}</strong> with Google PageSpeed Insights:</p>`}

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

          <h3>${isEstimate ? "Estimated metrics:" : "Metrics:"}</h3>
          <ul>
            <li><strong>LCP (Load Speed):</strong> ${metric("lcp")}</li>
            <li><strong>Total Blocking Time:</strong> ${metric("tbt")}</li>
            <li><strong>Visual Stability (CLS):</strong> ${metric("cls")}</li>
          </ul>

          <p style="background: #6324FC; color: white; padding: 15px; border-radius: 8px; text-align: center;">
            <strong>Estimated growth potential: ${escapeHtml(roi)}x ROI</strong>
          </p>

          <p>Based on your goal of <strong>"${escapeHtml(goal)}"</strong>, we recommend optimizing your Core Web Vitals to improve conversion rates.</p>
          <hr />
          <p style="font-size: 12px; color: #999;">Injaazh Global - Modern Agency Solutions. You received this email because this address was entered in the audit form on injaazh.com.</p>
        </div>
      `,
    });

    if (resendError) {
      console.error("[Audit API] Email provider rejected the audit report.");
    } else {
      emailSent = true;
    }
  } catch {
    console.warn("[Audit API] Email provider error; audit email skipped.");
  }

  // The report is still shown in the UI even if the email could not be sent.
  return NextResponse.json({
    success: true,
    emailSent,
    message: emailSent ? "Audit report sent successfully!" : "Audit completed. The email report could not be sent.",
  });
}

// Smart Fallback Generator
function generateFallbackData(url: string) {
  // Use URL length or string to generate semi-consistent "random" data
  const seed = url.length;
  const performance = 45 + (seed % 35); 
  const seo = 60 + (seed % 30);
  const gaps = Math.floor((100 - seo) / 4) + (performance < 60 ? 6 : 2);
  const roi = (performance < 50 ? 5.2 : 3.4).toFixed(1);

  return {
    performance,
    seo,
    roiPotential: roi,
    gapsFound: gaps,
    metrics: {
      lcp: "5.2s",
      tbt: "480ms",
      cls: "0.12",
      speedIndex: "3.4s"
    },
    isSimulated: true
  };
}
