/**
 * Simple in-memory sliding-window rate limiter for Server Actions.
 * Suitable for single-instance Node servers (e.g. Hostinger standalone / next start).
 */
export function createRateLimiter(windowMs = 60_000, maxRequests = 5) {
  const log = new Map<string, number[]>();

  return function checkRateLimit(key: string): boolean {
    const now = Date.now();
    const recent = (log.get(key) ?? []).filter((ts) => now - ts < windowMs);

    if (recent.length >= maxRequests) {
      log.set(key, recent);
      return false;
    }

    recent.push(now);
    log.set(key, recent);
    return true;
  };
}
