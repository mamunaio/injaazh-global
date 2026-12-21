/**
 * Shared in-memory rate limiting and duplicate detection for API routes.
 *
 * State lives in the memory of one server process, so limits are per instance
 * and reset on restart. That is enough for a single Node server; a multi-instance
 * deployment needs a shared store (e.g. Redis) behind the same interface.
 */

const MAX_TRACKED_KEYS = 10_000;

type Bucket = { timestamps: number[] };

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const buckets = new Map<string, Bucket>();
  let lastSweep = Date.now();

  function sweep(now: number) {
    if (now - lastSweep < windowMs && buckets.size < MAX_TRACKED_KEYS) return;
    for (const [key, bucket] of buckets) {
      bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);
      if (bucket.timestamps.length === 0) buckets.delete(key);
    }
    // Still full after expiring old entries: drop the oldest keys so memory stays bounded.
    while (buckets.size >= MAX_TRACKED_KEYS) {
      const oldest = buckets.keys().next().value;
      if (oldest === undefined) break;
      buckets.delete(oldest);
    }
    lastSweep = now;
  }

  /** Records one request for `key`; returns false when the key is over its limit. */
  return function allow(key: string): boolean {
    const now = Date.now();
    sweep(now);
    const bucket = buckets.get(key) ?? { timestamps: [] };
    bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);
    if (bucket.timestamps.length >= limit) {
      buckets.set(key, bucket);
      return false;
    }
    bucket.timestamps.push(now);
    buckets.set(key, bucket);
    return true;
  };
}

export function createDuplicateGuard(windowMs: number) {
  const seen = new Map<string, number>();
  let lastSweep = Date.now();

  /** Returns true when the same key was seen within the window, and records it otherwise. */
  return function isDuplicate(key: string): boolean {
    const now = Date.now();
    if (now - lastSweep >= windowMs || seen.size >= MAX_TRACKED_KEYS) {
      for (const [k, t] of seen) if (now - t >= windowMs) seen.delete(k);
      while (seen.size >= MAX_TRACKED_KEYS) {
        const oldest = seen.keys().next().value;
        if (oldest === undefined) break;
        seen.delete(oldest);
      }
      lastSweep = now;
    }
    const last = seen.get(key);
    if (last !== undefined && now - last < windowMs) return true;
    seen.set(key, now);
    return false;
  };
}

/**
 * Best-effort client IP. The rightmost X-Forwarded-For entry is the one added by
 * the proxy closest to this server, so a client cannot choose it by sending its
 * own header (unlike the leftmost entry). Hosts such as Vercel overwrite the
 * header entirely, in which case it holds a single entry.
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",").map((part) => part.trim()).filter(Boolean);
    const last = parts.at(-1);
    if (last) return last;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
