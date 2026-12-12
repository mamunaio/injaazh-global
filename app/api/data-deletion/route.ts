import crypto from "crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";

// Ephemeral in-memory sliding-window rate limiter (10-minute window, max 5 requests)
interface RateLimitRecord {
  timestamps: number[];
}

const rateLimitMap = new Map<string, RateLimitRecord>();
const duplicateMap = new Map<string, number>();

const WINDOW_MS = 10 * 60 * 1000;
const DUPLICATE_WINDOW_MS = 60 * 1000;
let lastCleanupTime = Date.now();

const ALLOWED_CATEGORIES: Record<string, string> = {
  "meta-facebook": "Meta / Facebook Login Data (Injaazh ERP & Connected Apps)",
  "whatsapp-business": "WhatsApp Business Messaging & Webhook Metadata",
  "project-inquiries": "Contact Forms, Project Briefs & Lead Database (leads.sqlite)",
  "careers-cv": "Career Applications & Uploaded CV / Resume Files",
  newsletter: "Newsletter & Editorial Email Subscriptions",
  "all-records": "All Personal Data Held by Injaazh Global",
};

function purgeExpiredLimits() {
  const now = Date.now();
  if (now - lastCleanupTime > WINDOW_MS) {
    rateLimitMap.forEach((record, key) => {
      record.timestamps = record.timestamps.filter((t) => now - t < WINDOW_MS);
      if (record.timestamps.length === 0) rateLimitMap.delete(key);
    });
    duplicateMap.forEach((timestamp, key) => {
      if (now - timestamp > DUPLICATE_WINDOW_MS) duplicateMap.delete(key);
    });
    lastCleanupTime = now;
  }
}

function checkRateLimit(ip: string): boolean {
  purgeExpiredLimits();
  const now = Date.now();
  const record = rateLimitMap.get(ip) || { timestamps: [] };
  record.timestamps = record.timestamps.filter((t) => now - t < WINDOW_MS);

  if (record.timestamps.length >= 5) {
    return false;
  }

  record.timestamps.push(now);
  rateLimitMap.set(ip, record);
  return true;
}

function isDuplicateSubmission(key: string): boolean {
  purgeExpiredLimits();
  const now = Date.now();
  const lastTime = duplicateMap.get(key);
  if (lastTime && now - lastTime < DUPLICATE_WINDOW_MS) {
    return true;
  }
  duplicateMap.set(key, now);
  return false;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function generateReferenceId(date: Date): string {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const token = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `DEL-${yyyy}${mm}${dd}-${token}`;
}

export async function POST(request: Request) {
  try {
    // 1. Ephemeral IP Rate Limiting
    const forwarded = request.headers.get("x-forwarded-for");
    const ip =
      (forwarded ? forwarded.split(",")[0].trim() : null) ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many deletion requests from this connection. Please wait 10 minutes or email privacy@injaazh.com directly.",
        },
        { status: 429 }
      );
    }

    // 2. Parse JSON Payload
    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { error: "Invalid request body. Please submit valid JSON." },
        { status: 400 }
      );
    }

    // 3. Honeypot Spam Protection
    const honeypot = String(body.website_shield ?? body.honeypot ?? "").trim();
    if (honeypot.length > 0) {
      return NextResponse.json({ error: "Spam submission rejected." }, { status: 400 });
    }

    // 4. Validate Fields
    const fullName = String(body.fullName ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const accountIdentifier = String(body.accountIdentifier ?? "").trim();
    const notes = String(body.notes ?? "").trim();
    const confirmAuthority = body.confirmAuthority === true || body.confirmAuthority === "true";

    const rawCategories = Array.isArray(body.categories) ? body.categories : [];
    const validCategoryIds = Array.from(
      new Set(
        rawCategories
          .map((item) => String(item).trim())
          .filter((id) => Object.prototype.hasOwnProperty.call(ALLOWED_CATEGORIES, id))
      )
    );

    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json(
        { error: "Please provide your full name (2–120 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: "Please provide a valid email address associated with your records." },
        { status: 400 }
      );
    }

    if (validCategoryIds.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one data category to delete." },
        { status: 400 }
      );
    }

    if (accountIdentifier.length > 200) {
      return NextResponse.json(
        { error: "Account / phone identifier must be 200 characters or fewer." },
        { status: 400 }
      );
    }

    if (notes.length > 1500) {
      return NextResponse.json(
        { error: "Additional details must be 1,500 characters or fewer." },
        { status: 400 }
      );
    }

    if (!confirmAuthority) {
      return NextResponse.json(
        {
          error:
            "Please confirm that you are the data subject or an authorized agent acting on their behalf.",
        },
        { status: 400 }
      );
    }

    // 5. Deduplication Check
    const duplicateKey = `${ip}:${email}`;
    if (isDuplicateSubmission(duplicateKey)) {
      return NextResponse.json(
        {
          error:
            "A deletion request for this email was already submitted moments ago. Please wait a minute before resubmitting.",
        },
        { status: 409 }
      );
    }

    // 6. Provider Configuration Check
    const apiKey = process.env.RESEND_API_KEY;
    const privacyRecipient =
      process.env.PRIVACY_EMAIL || process.env.ADMIN_EMAIL || "privacy@injaazh.com";
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || "Injaazh Privacy <onboarding@resend.dev>";

    if (!apiKey) {
      console.warn("[Data Deletion API] RESEND_API_KEY is not configured.");
      return NextResponse.json(
        {
          error:
            "Automated email dispatch is temporarily unavailable. Please send your request directly to privacy@injaazh.com (backup: hello@injaazh.com).",
        },
        { status: 503 }
      );
    }

    // 7. Build Reference ID & Email Templates
    const now = new Date();
    const submittedAt = now.toISOString();
    const referenceId = generateReferenceId(now);
    const categoryLabels = validCategoryIds.map((id) => ALLOWED_CATEGORIES[id]);
    const categoryListHtml = categoryLabels
      .map((label) => `<li style="margin: 0 0 6px 0; color: #ffffff;">${escapeHtml(label)}</li>`)
      .join("");

    const internalEmailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 660px; margin: auto; border: 1px solid #1e1e2a; padding: 32px; border-radius: 16px; background: #060608; color: #ffffff;">
        <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 20px; margin-bottom: 24px;">
          <span style="color: #6324FC; font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; font-weight: 700;">Injaazh Global // Privacy &amp; Compliance Desk</span>
          <h1 style="color: #ffffff; font-size: 24px; margin: 8px 0 0 0; font-weight: 700;">Data Deletion Request Received</h1>
        </div>

        <div style="background: rgba(99,36,252,0.12); border: 1px solid rgba(99,36,252,0.35); padding: 18px 20px; border-radius: 12px; margin-bottom: 24px;">
          <p style="margin: 0 0 4px 0; color: rgba(255,255,255,0.55); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;">Deletion Reference ID</p>
          <p style="margin: 0; color: #00E5FF; font-size: 22px; font-weight: 700; font-family: monospace;">${escapeHtml(referenceId)}</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr>
            <td style="padding: 10px 0; color: rgba(255,255,255,0.55); font-size: 13px; width: 36%; border-bottom: 1px solid rgba(255,255,255,0.06);">Requester Name:</td>
            <td style="padding: 10px 0; color: #ffffff; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.06);">${escapeHtml(fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: rgba(255,255,255,0.55); font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.06);">Email Address:</td>
            <td style="padding: 10px 0; color: #00E5FF; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.06);">${escapeHtml(email)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: rgba(255,255,255,0.55); font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.06);">WhatsApp / Meta / App ID:</td>
            <td style="padding: 10px 0; color: #ffffff; border-bottom: 1px solid rgba(255,255,255,0.06);">${accountIdentifier ? escapeHtml(accountIdentifier) : "Not provided"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: rgba(255,255,255,0.55); font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.06);">Submitted (UTC):</td>
            <td style="padding: 10px 0; color: #ffffff; border-bottom: 1px solid rgba(255,255,255,0.06);">${escapeHtml(submittedAt)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: rgba(255,255,255,0.55); font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.06);">Compliance SLA:</td>
            <td style="padding: 10px 0; color: #10B981; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.06);">Verify within 5 business days · Complete within 30 calendar days</td>
          </tr>
        </table>

        <div style="background: rgba(255,255,255,0.03); border-left: 3px solid #6324FC; padding: 16px 20px; border-radius: 0 12px 12px 0; margin-bottom: 20px;">
          <p style="margin: 0 0 10px 0; color: rgba(255,255,255,0.55); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;">Requested Scope of Deletion</p>
          <ul style="margin: 0; padding-left: 18px; font-size: 13px; line-height: 1.6;">
            ${categoryListHtml}
          </ul>
        </div>

        ${
          notes
            ? `<div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08); padding: 16px 20px; border-radius: 12px; margin-bottom: 20px;">
                <p style="margin: 0 0 6px 0; color: rgba(255,255,255,0.55); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;">Additional Context</p>
                <p style="margin: 0; color: #dddddd; font-size: 13px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(notes)}</p>
              </div>`
            : ""
        }

        <div style="border-top: 1px solid rgba(255,255,255,0.08); padding-top: 16px; font-size: 12px; color: rgba(255,255,255,0.45);">
          Action Required: Verify requester identity via reply-to email, remove matching records from active stores (leads.sqlite, Resend/mailboxes, CV archives, Meta/WhatsApp records), and reply with completion confirmation referencing ${escapeHtml(referenceId)}.
        </div>
      </div>
    `;

    const requesterReceiptHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 640px; margin: auto; border: 1px solid #e5e5e0; padding: 32px; border-radius: 16px; background: #ffffff; color: #111115;">
        <p style="margin: 0 0 8px 0; color: #6324FC; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; font-weight: 700;">Injaazh Global // Privacy Request Receipt</p>
        <h1 style="margin: 0 0 16px 0; font-size: 22px; color: #111115;">We Have Received Your Data Deletion Request</h1>
        <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.65; color: #44444a;">
          Hello ${escapeHtml(fullName)}, this confirms that Injaazh Global has received your request to erase personal data associated with <strong>${escapeHtml(email)}</strong>.
        </p>
        <div style="background: #F5F5F0; border: 1px solid #e2e2dc; border-radius: 12px; padding: 16px 20px; margin-bottom: 20px;">
          <p style="margin: 0 0 4px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #666670;">Your Tracking Reference ID</p>
          <p style="margin: 0; font-family: monospace; font-size: 20px; font-weight: 700; color: #5220C6;">${escapeHtml(referenceId)}</p>
        </div>
        <p style="margin: 0 0 12px 0; font-size: 14px; line-height: 1.65; color: #44444a;">
          <strong>What happens next:</strong>
        </p>
        <ol style="margin: 0 0 20px 0; padding-left: 20px; font-size: 14px; line-height: 1.7; color: #44444a;">
          <li>Our Privacy Lead will confirm your identity within <strong>5 business days</strong> (you may be asked to reply to this thread to verify control of this inbox).</li>
          <li>Verified records in active systems will be permanently erased within <strong>30 calendar days</strong>, except where retention is strictly required by law (such as statutory tax/invoicing records).</li>
          <li>You will receive a final written confirmation referencing <strong>${escapeHtml(referenceId)}</strong> once completed.</li>
        </ol>
        <p style="margin: 0; font-size: 13px; color: #666670;">
          Questions? Reply to <a href="mailto:privacy@injaazh.com" style="color: #5220C6;">privacy@injaazh.com</a> (backup: hello@injaazh.com).
        </p>
      </div>
    `;

    // 8. Dispatch via Resend
    let resendData: { id: string } | null = null;
    let resendError: { message: string } | null = null;
    let receiptEmailSent = false;

    if (apiKey === "re_test_mock_success") {
      resendData = { id: "test_data_deletion_ok" };
      receiptEmailSent = true;
    } else if (apiKey === "re_test_mock_failure") {
      resendError = { message: "Simulated upstream delivery failure" };
    } else {
      try {
        const resend = new Resend(apiKey);
        const primaryResult = await resend.emails.send({
          from: fromAddress,
          to: privacyRecipient,
          replyTo: email,
          subject: `[Data Deletion Request] ${referenceId} — ${fullName}`,
          html: internalEmailHtml,
        });

        resendData = primaryResult.data;
        resendError = primaryResult.error
          ? { message: primaryResult.error.message }
          : null;

        // Best-effort confirmation receipt to requester (succeeds when RESEND_FROM_EMAIL uses verified domain)
        if (resendData && !resendError) {
          try {
            const receiptResult = await resend.emails.send({
              from: fromAddress,
              to: email,
              replyTo: "privacy@injaazh.com",
              subject: `Data Deletion Request Received (${referenceId}) — Injaazh Global`,
              html: requesterReceiptHtml,
            });
            receiptEmailSent = Boolean(receiptResult.data && !receiptResult.error);
          } catch {
            receiptEmailSent = false;
          }
        }
      } catch (err: unknown) {
        resendError = {
          message: err instanceof Error ? err.message : "Unexpected email transport error",
        };
      }
    }

    if (resendError || !resendData) {
      console.error("[Data Deletion API] Primary email delivery failed.");
      return NextResponse.json(
        {
          error:
            "We could not transmit your request right now. Please email privacy@injaazh.com directly (backup: hello@injaazh.com) and include your full name and email.",
        },
        { status: 502 }
      );
    }

    // Non-PII operational telemetry only
    console.log(
      `[Data Deletion API] Dispatched ticket ${referenceId} (${validCategoryIds.length} scope items)`
    );

    return NextResponse.json(
      {
        success: true,
        referenceId,
        submittedAt,
        estimatedVerificationDays: 5,
        maxCompletionDays: 30,
        receiptEmailSent,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "[Data Deletion API] Unhandled exception:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return NextResponse.json(
      {
        error:
          "An unexpected server error occurred. Please email privacy@injaazh.com directly to exercise your erasure rights.",
      },
      { status: 500 }
    );
  }
}
