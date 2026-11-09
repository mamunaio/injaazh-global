import { NextResponse } from "next/server";
import { Resend } from "resend";

// In-memory sliding window rate limiter
interface RateLimitRecord {
  timestamps: number[];
}

const rateLimitMap = new Map<string, RateLimitRecord>();
const duplicateMap = new Map<string, number>();

const CLEANUP_INTERVAL_MS = 10 * 60 * 1000;
let lastCleanupTime = Date.now();

function purgeExpiredLimits() {
  const now = Date.now();
  if (now - lastCleanupTime > CLEANUP_INTERVAL_MS) {
    rateLimitMap.forEach((record, key) => {
      record.timestamps = record.timestamps.filter(t => now - t < 10 * 60 * 1000);
      if (record.timestamps.length === 0) rateLimitMap.delete(key);
    });
    duplicateMap.forEach((timestamp, key) => {
      if (now - timestamp > 60 * 1000) duplicateMap.delete(key);
    });
    lastCleanupTime = now;
  }
}

function checkRateLimit(ip: string): boolean {
  purgeExpiredLimits();
  const now = Date.now();
  const record = rateLimitMap.get(ip) || { timestamps: [] };
  // 10-minute window
  record.timestamps = record.timestamps.filter(t => now - t < 10 * 60 * 1000);

  if (record.timestamps.length >= 5) {
    return false; // Exceeded limit (max 5 requests per 10 minutes)
  }

  record.timestamps.push(now);
  rateLimitMap.set(ip, record);
  return true;
}

function isDuplicateSubmission(key: string): boolean {
  purgeExpiredLimits();
  const now = Date.now();
  const lastTime = duplicateMap.get(key);
  if (lastTime && now - lastTime < 30 * 1000) {
    return true; // Duplicate within 30 seconds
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

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}

export async function POST(request: Request) {
  try {
    // 1. IP & Rate Limiting Verification
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = (forwarded ? forwarded.split(",")[0].trim() : null) || request.headers.get("x-real-ip") || "127.0.0.1";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait a few minutes before submitting another application." },
        { status: 429 }
      );
    }

    // 2. Parse Multipart Form Data
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return NextResponse.json(
        { error: "Invalid form encoding. Please submit standard multipart form data." },
        { status: 400 }
      );
    }

    // 3. Honeypot Spam Protection
    const honeypot = formData.get("website_shield")?.toString()?.trim();
    if (honeypot && honeypot.length > 0) {
      return NextResponse.json(
        { error: "Spam submission rejected." },
        { status: 400 }
      );
    }

    // 4. Extract Form Fields
    const name = formData.get("name")?.toString()?.trim();
    const email = formData.get("email")?.toString()?.trim()?.toLowerCase();
    const role = formData.get("role")?.toString()?.trim() || "Digital Architect";
    const portfolio = formData.get("portfolio")?.toString()?.trim();
    const pitch = formData.get("pitch")?.toString()?.trim();
    const rawFile = formData.get("resume");

    // 5. Server-Side Validation: Name
    if (!name || name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid full name (2-100 characters)." },
        { status: 400 }
      );
    }

    // 6. Server-Side Validation: Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // 7. Server-Side Validation: Role
    if (!role || role.length < 2 || role.length > 100) {
      return NextResponse.json(
        { error: "Please specify the mission/role you are applying for." },
        { status: 400 }
      );
    }

    // 8. Server-Side Validation: Portfolio / LinkedIn URL
    if (!portfolio) {
      return NextResponse.json(
        { error: "Please provide a LinkedIn or portfolio URL." },
        { status: 400 }
      );
    }

    let formattedPortfolio = portfolio;
    if (!formattedPortfolio.startsWith("http://") && !formattedPortfolio.startsWith("https://")) {
      formattedPortfolio = "https://" + formattedPortfolio;
    }

    try {
      const parsedUrl = new URL(formattedPortfolio);
      if (!["http:", "https:"].includes(parsedUrl.protocol) || !parsedUrl.hostname.includes(".")) {
        throw new Error();
      }
    } catch {
      return NextResponse.json(
        { error: "Please enter a valid portfolio or LinkedIn URL (e.g. https://linkedin.com/in/user)." },
        { status: 400 }
      );
    }

    // 9. Server-Side Validation: Pitch
    if (!pitch || pitch.length < 10 || pitch.length > 3000) {
      return NextResponse.json(
        { error: "Please describe your edge in between 10 and 3,000 characters." },
        { status: 400 }
      );
    }

    // 10. Duplicate Submission Detection (IP + Email + Role)
    const duplicateKey = `${ip}:${email}:${role}`;
    if (isDuplicateSubmission(duplicateKey)) {
      return NextResponse.json(
        { error: "Duplicate application detected. Your application is already being processed." },
        { status: 409 }
      );
    }

    // 11. Resume File Validation & Attachment Buffer
    let fileBuffer: Buffer | null = null;
    let fileName = "";
    let fileMime = "";

    if (rawFile && typeof rawFile === "object" && "size" in rawFile && (rawFile as File).size > 0) {
      const file = rawFile as File;

      // 5MB limit check (5,242,880 bytes)
      const MAX_FILE_SIZE = 5 * 1024 * 1024;
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: "Resume file size exceeds the 5MB limit. Please upload a smaller document." },
          { status: 400 }
        );
      }

      // Allowed extensions & mime types (Strictly PDF and DOCX)
      const allowedExtensions = [".pdf", ".docx"];
      const allowedMimes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/octet-stream"
      ];

      const originalName = file.name || "";
      const dotIndex = originalName.lastIndexOf(".");
      const extension = dotIndex !== -1 ? originalName.substring(dotIndex).toLowerCase() : "";

      if (!allowedExtensions.includes(extension) || (!allowedMimes.includes(file.type) && file.type !== "")) {
        return NextResponse.json(
          { error: "Invalid document format. Only PDF and DOCX files are accepted." },
          { status: 400 }
        );
      }

      // Check file magic bytes for forgery prevention (PDF: %PDF, DOCX: PK..)
      const arrayBuffer = await file.arrayBuffer();
      fileBuffer = Buffer.from(arrayBuffer);

      const isPdf = fileBuffer.length >= 4 && fileBuffer[0] === 0x25 && fileBuffer[1] === 0x50 && fileBuffer[2] === 0x44 && fileBuffer[3] === 0x46; // %PDF
      const isDocx = fileBuffer.length >= 4 && fileBuffer[0] === 0x50 && fileBuffer[1] === 0x4B && fileBuffer[2] === 0x03 && fileBuffer[3] === 0x04; // PK..

      if (!isPdf && !isDocx) {
        return NextResponse.json(
          { error: "Corrupted or invalid document signature. Please upload a genuine PDF or DOCX file." },
          { status: 400 }
        );
      }

      fileName = sanitizeFilename(originalName);
      fileMime = file.type || (isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    }

    // 12. Email Dispatch via Resend to ADMIN_EMAIL
    const apiKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL;

    // Missing Configuration Guard (Never report success if unconfigured)
    if (!apiKey || !adminEmail) {
      console.warn("[Careers API] RESEND_API_KEY or ADMIN_EMAIL is not configured.");
      return NextResponse.json(
        { error: "Careers submission service is temporarily unavailable due to missing server configuration. Please email careers@injaazh.com directly." },
        { status: 503 }
      );
    }

    // Prepare HTML Email Template
    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 650px; margin: auto; border: 1px solid #1a1a24; padding: 32px; border-radius: 16px; background: #060608; color: #ffffff;">
        <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 20px; margin-bottom: 24px;">
          <span style="color: #6324FC; font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase; font-weight: 700;">Injaazh Global // Talent Acquisition</span>
          <h1 style="color: #ffffff; font-size: 24px; margin: 8px 0 0 0; font-weight: 700;">New Candidate Dossier</h1>
        </div>

        <div style="background: rgba(99,36,252,0.1); border: 1px solid rgba(99,36,252,0.3); padding: 20px; border-radius: 12px; margin-bottom: 24px;">
          <p style="margin: 0 0 6px 0; color: rgba(255,255,255,0.5); font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Applied Objective</p>
          <p style="margin: 0; color: #ffffff; font-size: 20px; font-weight: 700;">${escapeHtml(role)}</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr>
            <td style="padding: 12px 0; color: rgba(255,255,255,0.5); font-size: 13px; width: 35%; border-bottom: 1px solid rgba(255,255,255,0.05);">Candidate Name:</td>
            <td style="padding: 12px 0; color: #ffffff; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.05);">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; color: rgba(255,255,255,0.5); font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.05);">Contact Email:</td>
            <td style="padding: 12px 0; color: #ffffff; border-bottom: 1px solid rgba(255,255,255,0.05);"><a href="mailto:${escapeHtml(email)}" style="color: #00E5FF; text-decoration: none;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 12px 0; color: rgba(255,255,255,0.5); font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.05);">Portfolio / Profile:</td>
            <td style="padding: 12px 0; color: #ffffff; border-bottom: 1px solid rgba(255,255,255,0.05);"><a href="${escapeHtml(formattedPortfolio)}" target="_blank" style="color: #00E5FF; text-decoration: none;">${escapeHtml(formattedPortfolio)}</a></td>
          </tr>
          <tr>
            <td style="padding: 12px 0; color: rgba(255,255,255,0.5); font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.05);">Resume File:</td>
            <td style="padding: 12px 0; color: #ffffff; border-bottom: 1px solid rgba(255,255,255,0.05);">${fileBuffer ? `Attached (${escapeHtml(fileName)})` : "No attachment uploaded"}</td>
          </tr>
        </table>

        <div style="background: rgba(255,255,255,0.02); border-left: 3px solid #6324FC; padding: 18px 20px; border-radius: 0 12px 12px 0; margin-bottom: 24px;">
          <p style="margin: 0 0 8px 0; color: rgba(255,255,255,0.5); font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Cover Pitch</p>
          <p style="margin: 0; color: #dddddd; line-height: 1.6; white-space: pre-wrap; font-size: 14px;">${escapeHtml(pitch)}</p>
        </div>

        <div style="border-top: 1px solid rgba(255,255,255,0.08); padding-top: 20px; text-align: center;">
          <p style="margin: 0; font-size: 11px; color: rgba(255,255,255,0.3);">Injaazh Global Automated Candidate Pipeline</p>
        </div>
      </div>
    `;

    const attachments = fileBuffer ? [{
      filename: fileName,
      content: fileBuffer,
      contentType: fileMime
    }] : [];

    // Test simulation hooks for automated testing suites
    let resendData: { id: string } | null = null;
    let resendError: { message: string } | null = null;

    if (apiKey === "re_test_mock_success") {
      resendData = { id: "test_resend_delivery_ok" };
    } else if (apiKey === "re_test_mock_failure") {
      resendError = { message: "Simulated upstream delivery failure" };
    } else {
      try {
        const resend = new Resend(apiKey);
        const sendResult = await resend.emails.send({
          from: "Injaazh Careers <onboarding@resend.dev>",
          to: adminEmail,
          replyTo: email,
          subject: `[Candidate Dossier] ${role} — ${name}`,
          html: emailHtml,
          attachments,
        });

        resendData = sendResult.data;
        resendError = sendResult.error ? { message: sendResult.error.message } : null;
      } catch (err: unknown) {
        resendError = { message: err instanceof Error ? err.message : "Unexpected Resend transport error" };
      }
    }

    // Delivery Failure Guard: Never report success if delivery fails
    if (resendError || !resendData) {
      console.error("[Careers API] Email delivery failed.");
      return NextResponse.json(
        { error: "Failed to deliver application to hiring team. Please try again or reach us at info@injaazh.com" },
        { status: 502 }
      );
    }

    // Non-PII telemetry logging only
    console.log(`[Careers API] Application successfully dispatched for role: ${role}`);

    return NextResponse.json({
      success: true,
      message: "Application transmitted successfully.",
      id: resendData.id,
    });

  } catch (error: unknown) {
    console.error("[Careers API] Server Error:", error instanceof Error ? error.message : "Internal Error");
    return NextResponse.json(
      { error: "Internal server error occurred while processing application." },
      { status: 500 }
    );
  }
}
