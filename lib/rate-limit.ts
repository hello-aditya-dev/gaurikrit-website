/**
 * Rate limiter — 5 submissions per minute per key, matching the previous
 * PHP build (file-based limiter). In-memory per server instance.
 */
const buckets = new Map<string, { count: number; reset: number }>();
const MAX = 5;
const WINDOW_MS = 60_000;

export function rateLimit(key: string): boolean {
  const now = Date.now();
  const data = buckets.get(key);
  if (!data || now > data.reset) {
    buckets.set(key, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  data.count += 1;
  return data.count <= MAX;
}

/** Client IP (for rate limiting / logging), as in the previous PHP build. */
export function clientIp(headers: Headers): string {
  const fwd = headers.get('x-forwarded-for') ?? '';
  if (fwd) {
    const first = fwd.split(',')[0];
    if (first) return first.trim();
  }
  return 'unknown';
}
