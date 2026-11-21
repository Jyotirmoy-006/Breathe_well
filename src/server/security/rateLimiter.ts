/**
 * @file rateLimiter.ts
 * @description In-memory rate limiter per IP address with sliding/fixed window support.
 * Protects endpoints from abuse, resource exhaustion, and denial of service.
 *
 * @remarks
 * **Serverless Limitation**:
 * This in-memory limiter state is bound to the lifespan of the host container instance.
 * In a distributed, multi-region serverless deployment (such as Vercel Edge/Serverless),
 * state is not synchronized across concurrent instances without an external distributed store
 * (e.g. Redis). It provides robust burst protection per container instance.
 */

/** Configuration options for a rate limiter instance. */
export interface RateLimiterOptions {
  /** Time window in milliseconds. */
  readonly windowMs: number;
  /** Maximum number of allowed requests per window. */
  readonly maxRequests: number;
}

/** Result returned after inspecting a rate limit. */
export interface RateLimitResult {
  /** Whether the request is permitted. */
  readonly allowed: boolean;
  /** Number of remaining allowed requests within current window. */
  readonly remaining: number;
  /** Milliseconds until the rate limit window resets. */
  readonly resetMs: number;
}

interface RateLimitRecord {
  count: number;
  resetTimeMs: number;
}

/** Canonical key for requests lacking platform-trusted client IP headers. */
export const UNKNOWN_CLIENT_KEY = 'unknown-client';

const DEFAULT_WINDOW_MS = 60_000;
const DEFAULT_MAX_REQUESTS = 30;
const MAX_ENTRIES_BEFORE_PRUNING = 5_000;
const UNKNOWN_CAPACITY_DIVISOR = 3;

class MemoryRateLimiter {
  private readonly records = new Map<string, RateLimitRecord>();
  private readonly windowMs: number;
  private readonly maxRequests: number;
  private readonly unknownMaxRequests: number;

  constructor(options?: Partial<RateLimiterOptions>) {
    this.windowMs = options?.windowMs ?? DEFAULT_WINDOW_MS;
    this.maxRequests = options?.maxRequests ?? DEFAULT_MAX_REQUESTS;
    this.unknownMaxRequests = Math.max(1, Math.floor(this.maxRequests / UNKNOWN_CAPACITY_DIVISOR));
  }

  private pruneExpired(now: number): void {
    if (this.records.size < MAX_ENTRIES_BEFORE_PRUNING) {
      return;
    }
    for (const [key, record] of this.records.entries()) {
      if (now > record.resetTimeMs) {
        this.records.delete(key);
      }
    }
  }

  public check(clientKey: string): RateLimitResult {
    const now = Date.now();
    this.pruneExpired(now);

    const maxAllowed =
      clientKey === UNKNOWN_CLIENT_KEY ? this.unknownMaxRequests : this.maxRequests;
    const existing = this.records.get(clientKey);

    if (!existing || now >= existing.resetTimeMs) {
      this.records.set(clientKey, { count: 1, resetTimeMs: now + this.windowMs });
      return {
        allowed: true,
        remaining: maxAllowed - 1,
        resetMs: this.windowMs,
      };
    }

    if (existing.count < maxAllowed) {
      existing.count += 1;
      return {
        allowed: true,
        remaining: maxAllowed - existing.count,
        resetMs: Math.max(0, existing.resetTimeMs - now),
      };
    }

    return {
      allowed: false,
      remaining: 0,
      resetMs: Math.max(0, existing.resetTimeMs - now),
    };
  }

  public reset(): void {
    this.records.clear();
  }
}

/** Pre-configured rate limiters for standard endpoints. */
export const geocodeRateLimiter = new MemoryRateLimiter({
  windowMs: 60_000,
  maxRequests: 30,
});

export const airQualityRateLimiter = new MemoryRateLimiter({
  windowMs: 60_000,
  maxRequests: 30,
});

export const planRateLimiter = new MemoryRateLimiter({
  windowMs: 60_000,
  maxRequests: 10,
});

export const chatRateLimiter = new MemoryRateLimiter({
  windowMs: 60_000,
  maxRequests: 20,
});

/**
 * Creates a dedicated rate limiter instance.
 *
 * @param options - Limiter window and capacity configuration.
 * @returns Rate limiter instance.
 */
export function createRateLimiter(options?: Partial<RateLimiterOptions>): {
  check: (clientKey: string) => RateLimitResult;
  reset: () => void;
} {
  const limiter = new MemoryRateLimiter(options);
  return {
    check: (key: string): RateLimitResult => limiter.check(key),
    reset: (): void => {
      limiter.reset();
    },
  };
}

/**
 * Extracts a client IP from platform-trusted headers only (x-real-ip / x-vercel-forwarded-for).
 * Never reads untrusted x-forwarded-for to prevent spoofing.
 *
 * @param headers - HTTP Headers or Request object.
 * @returns Trusted client IP or 'unknown-client' for shared strict rate limiting.
 */
export function getClientIp(headers: Headers | { get(name: string): string | null }): string {
  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp && realIp.length > 0) {
    return realIp;
  }

  const vercelForwardedFor = headers.get('x-vercel-forwarded-for')?.trim();
  if (vercelForwardedFor && vercelForwardedFor.length > 0) {
    return vercelForwardedFor;
  }

  return UNKNOWN_CLIENT_KEY;
}
