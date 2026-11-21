/**
 * @file fetchAllowlist.ts
 * @description Outbound fetch wrapper enforcing HTTPS-only hostname allowlisting, timeouts, and payload limits.
 * Prevents SSRF attacks, outbound abuse, open redirects, and unbounded memory consumption.
 */

import { logger } from '@/server/logger';

import {
  FetchAllowlistError,
  type FetchAllowlistErrorCode,
  type FetchAllowlistOptions,
} from './fetchAllowlistTypes';
import { readResponseBodyWithLimit } from './streamReader';

export { FetchAllowlistError };
export type { FetchAllowlistErrorCode, FetchAllowlistOptions };

/** Default outbound request timeout: 8 seconds. */
export const DEFAULT_FETCH_TIMEOUT_MS = 8_000;

/** Maximum response payload size: 1 MB. */
export const MAX_RESPONSE_PAYLOAD_BYTES = 1_048_576;

function matchesDomain(hostname: string): boolean {
  if (hostname === 'generativelanguage.googleapis.com') {
    return true;
  }
  if (hostname === 'open-meteo.com' || hostname.endsWith('.open-meteo.com')) {
    return true;
  }
  return false;
}

/**
 * Validates whether a raw URL targets an authorized external service over HTTPS.
 *
 * @param rawUrl - Target URL string.
 * @returns True if URL protocol is HTTPS and hostname passes the allowlist.
 */
export function isAllowedUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    if (parsed.username || parsed.password) {
      return false;
    }
    return matchesDomain(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

/**
 * Executes an outbound fetch ensuring domain allowlisting, timeout, and redirect constraints.
 *
 * @param url - Destination URL string.
 * @param init - Standard RequestInit options.
 * @param options - Custom timeout and size cap overrides.
 * @returns Resolved HTTP Response.
 * @throws FetchAllowlistError on security or network constraint violations.
 */
export async function fetchWithAllowlist(
  url: string,
  init?: RequestInit,
  options?: FetchAllowlistOptions,
): Promise<Response> {
  if (!isAllowedUrl(url)) {
    throw new FetchAllowlistError(`URL host is not authorized: ${url}`, 'DOMAIN_NOT_ALLOWED');
  }

  const timeoutMs = options?.timeoutMs ?? DEFAULT_FETCH_TIMEOUT_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(url, {
      redirect: 'error',
      ...init,
      signal: controller.signal,
    });
    return response;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new FetchAllowlistError(
        `Request exceeded timeout limit of ${String(timeoutMs)} ms.`,
        'TIMEOUT',
      );
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Performs an allowlisted fetch and parses JSON with strict streaming byte counter.
 *
 * @param url - Destination URL string.
 * @param init - Request options.
 * @param options - Custom timeout and payload size overrides.
 * @returns Parsed JSON body as unknown for explicit schema validation at the call site.
 */
export async function fetchJsonWithAllowlist(
  url: string,
  init?: RequestInit,
  options?: FetchAllowlistOptions,
): Promise<unknown> {
  const maxBytes = options?.maxBytes ?? MAX_RESPONSE_PAYLOAD_BYTES;
  const response = await fetchWithAllowlist(url, init, options);

  if (!response.ok) {
    logger.warn('Allowlisted fetch returned non-2xx status', { url, status: response.status });
    throw new FetchAllowlistError(
      `Outbound request failed with HTTP status ${String(response.status)}`,
      'HTTP_ERROR',
      response.status,
    );
  }

  const rawText = await readResponseBodyWithLimit(response, maxBytes);
  return JSON.parse(rawText);
}
