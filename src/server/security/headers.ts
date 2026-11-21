/**
 * @file headers.ts
 * @description Hardened HTTP security headers configuration and application utilities.
 * Enforces strict Content Security Policy, HSTS, frame protection, and origin isolation.
 */

/** Key-value representation of standard HTTP security headers. */
export interface SecurityHeaderEntry {
  readonly key: string;
  readonly value: string;
}

/**
 * Generates a hardened Content Security Policy header value.
 *
 * @param nonce - Optional cryptographically random base64 nonce for script authorization.
 * @returns Serialized CSP header string.
 */
export function generateContentSecurityPolicy(nonce?: string): string {
  const scriptDirective = nonce
    ? `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`
    : "script-src 'self' 'strict-dynamic'";

  return [
    "default-src 'self'",
    scriptDirective,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "object-src 'none'",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

export const CONTENT_SECURITY_POLICY = generateContentSecurityPolicy();

/** Canonical list of security headers for Next.js responses. */
export const SECURITY_HEADERS: readonly SecurityHeaderEntry[] = [
  { key: 'Content-Security-Policy', value: CONTENT_SECURITY_POLICY },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'geolocation=(self), camera=(), microphone=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

/** Map representation of security headers for direct dictionary lookups. */
export const SECURITY_HEADERS_MAP: Readonly<Record<string, string>> = Object.freeze(
  Object.fromEntries(SECURITY_HEADERS.map((entry) => [entry.key, entry.value])),
);

/**
 * Applies security headers directly onto a web standard Headers instance.
 *
 * @param headers - Target Headers instance to mutate with security headers.
 * @param nonce - Optional nonce to specialize Content-Security-Policy for this request.
 */
export function applySecurityHeaders(headers: Headers, nonce?: string): void {
  for (const entry of SECURITY_HEADERS) {
    headers.set(entry.key, entry.value);
  }
  if (nonce) {
    headers.set('Content-Security-Policy', generateContentSecurityPolicy(nonce));
  }
}
