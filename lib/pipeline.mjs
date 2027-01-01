import { findIndustry } from "./industries.mjs";
import { createHash, randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Resend } from "resend";

const duplicateWindow = 10 * 60_000;
const retryDelays = [60_000, 5 * 60_000, 15 * 60_000, 60 * 60_000];
const leaseDuration = 2 * 60_000;
const maxAttempts = retryDelays.length + 1;
const retryWindow = 23 * 60 * 60_000;

/** @typedef {{name: string, email: string, services: string[], budget: string, details: string, source: string, industry?: string}} Lead */

/** @param {unknown} input */
export function validateLead(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const { name, email, services = [], budget = "", details = "", industry, source = "project" } =
    /** @type {Record<string, unknown>} */ (input);

  if (typeof name !== "string" || !name.trim() || name.length > 120 || /[\r\n]/.test(name)) return null;
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email.trim())) return null;
  if (typeof budget !== "string" || budget.length > 120) return null;
  if (typeof details !== "string" || details.length > 8000) return null;
  if (source !== "contact" && source !== "project") return null;
  if (!Array.isArray(services) || services.length > 20 ||
      services.some(service => typeof service !== "string" || !service.trim() || service.length > 120)) return null;

  const origin = source === "contact" ? findIndustry(industry) : undefined;
  return {
    ...(origin ? { industry: origin.slug } : {}),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    services: [...new Set(services.map(service => service.trim()))].sort(),
    budget: budget.trim(),
    details: details.trim(),
    source,
  };
}

export function openPipeline() {
  const configuredPath = process.env.PIPELINE_DB_PATH;
  if (!configuredPath && process.env.NODE_ENV === "production") {
    throw new Error("PIPELINE_DB_PATH is required in production");
  }
  const path = resolve(/* turbopackIgnore: true */ configuredPath || ".pipeline/leads.sqlite");
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);

  try {
    db.exec(`
      PRAGMA busy_timeout = 5000;
      CREATE TABLE IF NOT EXISTS leads (
        id TEXT PRIMARY KEY,
        fingerprint TEXT NOT NULL,
        payload TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        attempts INTEGER NOT NULL DEFAULT 0,
        next_attempt_at INTEGER NOT NULL,
        lease_until INTEGER,
        status TEXT NOT NULL DEFAULT 'pending',
        provider_id TEXT
      );
      CREATE INDEX IF NOT EXISTS leads_fingerprint ON leads (fingerprint, created_at);
      CREATE INDEX IF NOT EXISTS leads_due ON leads (status, next_attempt_at);
    `);
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}

/** @param {DatabaseSync} db @param {Lead} lead */
export function saveLead(db, lead, now = Date.now()) {
  const payload = JSON.stringify(lead);
  const fingerprint = createHash("sha256").update(JSON.stringify([
    lead.name, lead.email, lead.services, lead.budget, lead.details,
    ...(lead.industry ? [lead.industry] : []),
  ])).digest("hex");
  const id = randomUUID();
  const inserted = db.prepare(`
    INSERT INTO leads (id, fingerprint, payload, created_at, next_attempt_at)
    SELECT ?, ?, ?, ?, ?
    WHERE NOT EXISTS (SELECT 1 FROM leads WHERE fingerprint = ? AND created_at > ?)
    RETURNING id
  `).get(id, fingerprint, payload, now, now, fingerprint, now - duplicateWindow);

  return { id, duplicate: !inserted };
}

/** @param {DatabaseSync} db @param {string | null} id */
export async function attemptDelivery(db, id = null, now = Date.now()) {
  db.prepare(`
    UPDATE leads SET status = 'failed', lease_until = NULL
    WHERE status = 'pending' AND (lease_until IS NULL OR lease_until <= ?)
      AND (attempts >= ? OR (attempts > 0 AND created_at <= ?))
  `).run(now, maxAttempts, now - retryWindow);

  const lead = db.prepare(`
    UPDATE leads
    SET attempts = attempts + 1, lease_until = ?
    WHERE id = (
      SELECT id FROM leads
      WHERE status = 'pending' AND next_attempt_at <= ? AND attempts < ?
        AND (lease_until IS NULL OR lease_until <= ?) AND (? IS NULL OR id = ?)
      ORDER BY next_attempt_at, created_at
      LIMIT 1
    )
    RETURNING id, payload, attempts
  `).get(now + leaseDuration, now, maxAttempts, now, id, id);
  if (!lead) return null;

  const { name, email, services, budget, details, source, industry } = /** @type {Lead} */ (JSON.parse(String(lead.payload)));
  const { RESEND_API_KEY, ADMIN_EMAIL, PIPELINE_FROM_EMAIL } = process.env;
  let providerId;
  try {
    if (!RESEND_API_KEY || !ADMIN_EMAIL || !PIPELINE_FROM_EMAIL) {
      throw new Error("Pipeline mail configuration is incomplete");
    }
    const resend = new Resend(RESEND_API_KEY);
    const result = await resend.emails.send({
      from: PIPELINE_FROM_EMAIL,
      to: ADMIN_EMAIL,
      replyTo: email,
      subject: source === "contact" ? "New Contact inquiry" : "New Project Inquiry",
      text: [
        `Lead ID: ${lead.id}`, `Name: ${name}`, `Email: ${email}`,
        ...(industry ? [`Industry page: ${findIndustry(industry)?.label ?? industry}`] : []),
        `Services: ${services.join(", ") || "Not specified"}`,
        `Budget: ${budget || "Not specified"}`, "", details,
      ].join("\n"),
    }, { idempotencyKey: `pipeline-${lead.id}`, signal: AbortSignal.timeout(8_000) });
    if (result.error || !result.data?.id) throw new Error("Email provider rejected the request");
    providerId = result.data.id;
  } catch {
    console.warn("[Pipeline] Lead email attempt failed", { id: lead.id, attempt: lead.attempts });
  }

  const attempts = Number(lead.attempts);
  const status = providerId ? "accepted" : attempts >= maxAttempts ? "failed" : "pending";
  db.prepare(`
    UPDATE leads SET status = ?, provider_id = ?, lease_until = NULL, next_attempt_at = ?
    WHERE id = ? AND attempts = ?
  `).run(status, providerId ?? null, Date.now() + (retryDelays[attempts - 1] ?? 0), lead.id, attempts);

  return status;
}
