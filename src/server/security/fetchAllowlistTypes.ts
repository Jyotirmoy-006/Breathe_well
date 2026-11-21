/**
 * @file fetchAllowlistTypes.ts
 * @description Type definitions and error class for outbound fetch allowlisting.
 */

/** Permitted error categorization codes for allowlist operations. */
export type FetchAllowlistErrorCode =
  'DOMAIN_NOT_ALLOWED' | 'TIMEOUT' | 'RESPONSE_TOO_LARGE' | 'INVALID_URL' | 'HTTP_ERROR';

/** Custom typed error representing allowlist and safety assertion failures. */
export class FetchAllowlistError extends Error {
  readonly code: FetchAllowlistErrorCode;
  readonly status?: number | undefined;

  constructor(message: string, code: FetchAllowlistErrorCode, status?: number) {
    super(message);
    this.name = 'FetchAllowlistError';
    this.code = code;
    this.status = status;
  }
}

/** Optional parameters for allowlisted fetch calls. */
export interface FetchAllowlistOptions {
  readonly timeoutMs?: number;
  readonly maxBytes?: number;
}
