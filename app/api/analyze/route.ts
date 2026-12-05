import { NextResponse } from "next/server";
import { Resend } from "resend";

type PageSpeedResult = {
  lighthouseResult?: {
    runtimeError?: { code?: string };
    categories?: Record<string, { score?: number | null }>;
    audits?: Record<string, { displayValue?: string }>;
  };
};

export async function GET(request: Request) {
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

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, url, performance, seo, roi, goal, metrics } = body;

    // 1. INPUT VALIDATION & LEAD LOGGING
    if (!email) {
      return NextResponse.json({ error: "Email is required to receive audit report." }, { status: 400 });
    }
    console.log(`NEW LEAD: ${name || "Anonymous"} (${email}) for ${url}`);

    // 2. REAL EMAIL DELIVERY VIA RESEND
    const resendApiKey = process.env.RESEND_API_KEY;
    let emailSent = false;

    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);
        const { error: resendError } = await resend.emails.send({
          from: "Injaazh Global <onboarding@resend.dev>",
          to: email, // Note: Resend only allows sending to the owner's email for unverified domains
          subject: `Your AI Performance Audit: ${url}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
            <h2 style="color: #6324FC;">AI Neural Audit Report</h2>
            <p>Hi ${name},</p>
            <p>We've completed the AI-driven performance audit for <strong>${url}</strong>. Here are your key results:</p>
            
            <div style="display: flex; gap: 20px; margin: 20px 0;">
              <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; text-align: center; flex: 1;">
                <div style="font-size: 24px; font-weight: bold; color: ${performance > 80 ? '#22c55e' : '#eab308'};">${performance}</div>
                <div style="font-size: 12px; color: #666;">Performance</div>
              </div>
              <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; text-align: center; flex: 1;">
                <div style="font-size: 24px; font-weight: bold; color: ${seo > 80 ? '#22c55e' : '#eab308'};">${seo}</div>
                <div style="font-size: 12px; color: #666;">SEO Score</div>
              </div>
            </div>

            <h3>Technical Deep-Dive:</h3>
            <ul>
              <li><strong>LCP (Load Speed):</strong> ${metrics?.lcp || 'N/A'}</li>
              <li><strong>Total Blocking Time:</strong> ${metrics?.tbt || 'N/A'}</li>
              <li><strong>Visual Stability (CLS):</strong> ${metrics?.cls || 'N/A'}</li>
            </ul>

            <p style="background: #6324FC; color: white; padding: 15px; border-radius: 8px; text-align: center;">
              <strong>ROI Potential: ${roi}x Growth</strong>
            </p>

            <p>Based on your goal of <strong>"${goal}"</strong>, we recommend optimizing your Core Web Vitals to improve conversion rates.</p>
            <hr />
            <p style="font-size: 12px; color: #999;">Injaazh Global - Modern Agency Solutions</p>
          </div>
        `
      });

      if (resendError) {
        console.error("Resend delivery failed (Domain likely unverified):", resendError);
      } else {
        emailSent = true;
      }
    } catch (err) {
      console.warn("Resend runtime error - skipping email:", err);
    }
  } else {
    console.warn("RESEND_API_KEY is not configured in environment variables. Audit email skipped.");
  }

    // Always return success so the UI can show the report, even if email fails
    return NextResponse.json({ 
      success: true, 
      emailSent,
      message: emailSent ? "Audit report sent successfully!" : "Audit completed (Email delivery skipped due to unverified domain)"
    });

  } catch (error) {
    console.error("Audit POST Error:", error);
    return NextResponse.json({ error: "Failed to process lead" }, { status: 500 });
  }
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
