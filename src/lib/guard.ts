import "server-only";
import { createHash } from "node:crypto";

/**
 * Lightweight, in-memory abuse protection.
 *
 * On serverless hosting each instance keeps its own memory, so these limits are
 * best-effort. They are backed up by the client-side lock, the honeypot, the
 * time-trap and the email provider's idempotency key. For high traffic, swap
 * these maps for a shared store such as Upstash Redis / Vercel KV.
 */

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 6;
const DUPLICATE_WINDOW_MS = 30 * 60 * 1000;
export const MIN_FILL_TIME_MS = 3000;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;

const hits = new Map<string, number[]>();
const recent = new Map<string, number>();

function prune(now: number) {
  if (recent.size > 5000) recent.clear();
  if (hits.size > 5000) hits.clear();
  for (const [key, at] of recent) if (now - at > DUPLICATE_WINDOW_MS) recent.delete(key);
}

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export function isRateLimited(ip: string, now = Date.now()) {
  const list = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > RATE_MAX;
}

export function fingerprint(parts: (string | number)[]) {
  return createHash("sha256")
    .update(parts.map((p) => String(p).trim().toLowerCase()).join("|"))
    .digest("hex");
}

export function isDuplicate(keys: string[], now = Date.now()) {
  prune(now);
  return keys.some((k) => recent.has(k));
}

export function rememberSubmission(keys: string[], now = Date.now()) {
  for (const k of keys) recent.set(k, now);
}

export function checkTiming(startedAt: number, now = Date.now()) {
  const elapsed = now - startedAt;
  if (elapsed < MIN_FILL_TIME_MS) return "too-fast" as const;
  if (elapsed > MAX_FORM_AGE_MS) return "expired" as const;
  return "ok" as const;
}

/** Rejects cross-site POSTs: when the browser sends an Origin, it must match this host. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
