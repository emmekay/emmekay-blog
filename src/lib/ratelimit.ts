/**
 * Rate limiting for the chat API.
 *
 * Uses Upstash Redis (serverless, free tier generous) to throttle per-IP
 * requests. Graceful-degrade: if the Upstash env vars are missing (e.g.
 * local dev), `rateLimit` returns `{ ok: true }` instead of throwing.
 * This lets the site still run without Upstash configured, while
 * production stays protected.
 */

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

// Sliding window: 10 requests per minute, per IP.
// Chatty enough for a real exchange, tight enough to catch abuse.
export const WINDOW = "1 m";
export const LIMIT = 10;

let limiter: Ratelimit | null = null;

if (url && token) {
  const redis = new Redis({ url, token });
  limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(LIMIT, WINDOW),
    analytics: true,
    prefix: "rl:chat",
  });
}

export type RateLimitResult = {
  ok: boolean;
  /** Remaining requests in the current window. */
  remaining: number;
  /** Unix ms timestamp when the window resets. */
  reset: number;
  /** Max requests per window. */
  limit: number;
};

export async function rateLimit(identifier: string): Promise<RateLimitResult> {
  if (!limiter) {
    // Not configured (local dev, preview without secrets). Fail open.
    return { ok: true, remaining: LIMIT, reset: 0, limit: LIMIT };
  }

  const result = await limiter.limit(identifier);
  return {
    ok: result.success,
    remaining: result.remaining,
    reset: result.reset,
    limit: result.limit,
  };
}

/**
 * Pull the best-guess client IP out of Next.js standard forwarded headers.
 * Falls back to a fixed key so unknown clients still get rate-limited
 * (just all together — better than letting them bypass).
 */
export function clientIdentifier(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const real = req.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}
