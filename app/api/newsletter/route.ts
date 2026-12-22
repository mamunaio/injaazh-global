import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createDuplicateGuard, createRateLimiter, escapeHtml, getClientIp } from "@/lib/rateLimit";

const allowRequest = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });
const isDuplicateSubmission = createDuplicateGuard(60 * 1000);

export async function POST(request: Request) {
  try {
    // 1. IP & Rate Limiting Verification
    const ip = getClientIp(request);

    if (!allowRequest(ip)) {
      return NextResponse.json(
        { error: "Too many subscription attempts. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    // 2. Parse Request Payload (JSON or FormData)
    let email = "";
    let consent = false;
    let honeypot = "";
    let source = "Website";

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      try {
        const body = await request.json();
        email = body.email ? String(body.email).trim().toLowerCase() : "";
        consent = body.consent === true || body.consent === "true";
        honeypot = body.website_shield ? String(body.website_shield).trim() : (body.honeypot ? String(body.honeypot).trim() : "");
        source = body.source ? String(body.source).trim() : "Website";
      } catch {
        return NextResponse.json(
          { error: "Invalid JSON payload. Please submit valid JSON." },
          { status: 400 }
        );
      }
    } else if (
      contentType.includes("multipart/form-data") ||
      contentType.includes("application/x-www-form-urlencoded")
    ) {
      try {
        const formData = await request.formData();
        email = formData.get("email") ? String(formData.get("email")).trim().toLowerCase() : "";
        const consentVal = formData.get("consent");
        consent = consentVal === "true" || consentVal === "on" || consentVal === "1";
        honeypot = (formData.get("website_shield") || formData.get("honeypot") || "").toString().trim();
        source = formData.get("source") ? String(formData.get("source")).trim() : "Website";
      } catch {
        return NextResponse.json(
          { error: "Invalid form encoding." },
          { status: 400 }
        );
      }
    } else {
      try {
        const body = await request.json();
        email = body.email ? String(body.email).trim().toLowerCase() : "";
        consent = body.consent === true || body.consent === "true";
        honeypot = body.website_shield ? String(body.website_shield).trim() : (body.honeypot ? String(body.honeypot).trim() : "");
        source = body.source ? String(body.source).trim() : "Website";
      } catch {
        return NextResponse.json(
          { error: "Unsupported content type or invalid payload." },
          { status: 400 }
        );
      }
    }

    // 3. Honeypot Spam Protection
    if (honeypot && honeypot.length > 0) {
      return NextResponse.json(
        { error: "Spam submission rejected." },
        { status: 400 }
      );
    }

    // 4. Server-Side Email Validation (RFC 5322 regex and length limit)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // 5. Server-Side Consent Validation (Strict explicit consent required)
    if (!consent) {
      return NextResponse.json(
        { error: "Consent to receive newsletter communications is required." },
        { status: 400 }
      );
    }

    // 6. Deduplication Check (Same email from same IP within 60s)
    const duplicateKey = `${ip}:${email}`;
    if (isDuplicateSubmission(duplicateKey)) {
      return NextResponse.json(
        { error: "You have already submitted a subscription request recently." },
        { status: 409 }
      );
    }

    // 7. Environment & Provider Configuration Guard (Never report success if unconfigured)
    const apiKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    if (!apiKey || !adminEmail || !fromEmail) {
      console.warn("[Newsletter API] RESEND_API_KEY, ADMIN_EMAIL or RESEND_FROM_EMAIL is not configured.");
      return NextResponse.json(
        { error: "Newsletter subscription service is temporarily unavailable due to missing server configuration. Please contact hello@injaazh.com directly." },
        { status: 503 }
      );
    }

    // 8. Prepare Notification Email Template
    const timestampIso = new Date().toISOString();
    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 650px; margin: auto; border: 1px solid #1a1a24; padding: 32px; border-radius: 16px; background: #060608; color: #ffffff;">
        <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 20px; margin-bottom: 24px;">
          <span style="color: #6324FC; font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase; font-weight: 700;">Injaazh Global // Intelligence Network</span>
          <h1 style="color: #ffffff; font-size: 24px; margin: 8px 0 0 0; font-weight: 700;">New Newsletter Subscriber</h1>
        </div>

        <div style="background: rgba(99,36,252,0.1); border: 1px solid rgba(99,36,252,0.3); padding: 20px; border-radius: 12px; margin-bottom: 24px;">
          <p style="margin: 0 0 6px 0; color: rgba(255,255,255,0.5); font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Subscriber Email</p>
          <p style="margin: 0; color: #00E5FF; font-size: 20px; font-weight: 700;">${escapeHtml(email)}</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr>
            <td style="padding: 12px 0; color: rgba(255,255,255,0.5); font-size: 13px; width: 35%; border-bottom: 1px solid rgba(255,255,255,0.05);">Touchpoint Source:</td>
            <td style="padding: 12px 0; color: #ffffff; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.05);">${escapeHtml(source)}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; color: rgba(255,255,255,0.5); font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.05);">Subscription Timestamp:</td>
            <td style="padding: 12px 0; color: #ffffff; border-bottom: 1px solid rgba(255,255,255,0.05);">${escapeHtml(timestampIso)}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; color: rgba(255,255,255,0.5); font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.05);">Consent Verification:</td>
            <td style="padding: 12px 0; color: #10B981; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.05);">Confirmed (Explicit affirmative consent)</td>
          </tr>
        </table>

        <div style="background: rgba(255,255,255,0.02); border-left: 3px solid #6324FC; padding: 18px 20px; border-radius: 0 12px 12px 0; margin-bottom: 24px;">
          <p style="margin: 0 0 6px 0; color: rgba(255,255,255,0.5); font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Unsubscribe & Audience Management</p>
          <p style="margin: 0; color: #dddddd; line-height: 1.6; font-size: 13px;">
            This subscriber gave explicit consent on injaazh.com to receive email updates. To process an unsubscribe request or manage audience records, update your marketing mailing list or contact <a href="mailto:hello@injaazh.com" style="color: #00E5FF; text-decoration: none;">hello@injaazh.com</a>.
          </p>
        </div>

        <div style="border-top: 1px solid rgba(255,255,255,0.08); padding-top: 20px; text-align: center;">
          <p style="margin: 0; font-size: 11px; color: rgba(255,255,255,0.3);">Injaazh Global Automated Newsletter Dispatch</p>
        </div>
      </div>
    `;

    // 9. Email Dispatch via Resend
    let resendData: { id: string } | null = null;
    let resendError: { message: string } | null = null;

    if (apiKey === "re_test_mock_success") {
      resendData = { id: "test_newsletter_delivery_ok" };
    } else if (apiKey === "re_test_mock_failure") {
      resendError = { message: "Simulated upstream delivery failure" };
    } else {
      try {
        const resend = new Resend(apiKey);
        const sendResult = await resend.emails.send({
          from: fromEmail,
          to: adminEmail,
          replyTo: email,
          subject: `[Newsletter Subscription] New subscriber: ${email}`,
          html: emailHtml,
        });

        resendData = sendResult.data;
        resendError = sendResult.error ? { message: sendResult.error.message } : null;
      } catch (err: unknown) {
        resendError = {
          message: err instanceof Error ? err.message : "Unexpected Resend transport error",
        };
      }
    }

    // 10. Delivery Failure Guard (Never report success if delivery fails)
    if (resendError || !resendData) {
      console.error("[Newsletter API] Email delivery failed.");
      return NextResponse.json(
        { error: "Failed to dispatch newsletter subscription. Please try again or reach us at hello@injaazh.com" },
        { status: 502 }
      );
    }

    // 11. Non-PII Telemetry Logging
    console.log(`[Newsletter API] Subscription successfully dispatched for source: ${source}`);

    return NextResponse.json({
      success: true,
      message: "Thanks for subscribing.",
      id: resendData.id,
    });
  } catch (error: unknown) {
    console.error("[Newsletter API] Server Error:", error instanceof Error ? error.message : "Internal Error");
    return NextResponse.json(
      { error: "Internal server error occurred while processing subscription." },
      { status: 500 }
    );
  }
}

