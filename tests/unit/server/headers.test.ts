/**
 * @file headers.test.ts
 * @description Unit tests for HTTP security headers configuration and application.
 */

import { describe, expect, it } from 'vitest';

import {
  applySecurityHeaders,
  SECURITY_HEADERS,
  SECURITY_HEADERS_MAP,
} from '@/server/security/headers';

describe('security headers', () => {
  it('enforces strict nonce-based CSP without unsafe-inline in script-src and self-only connect-src', () => {
    const csp = SECURITY_HEADERS_MAP['Content-Security-Policy'];
    expect(csp).toBeDefined();
    expect(csp).not.toContain("script-src 'self' 'unsafe-inline'");
    expect(csp).toContain("'strict-dynamic'");
    expect(csp).toContain("connect-src 'self'");
    expect(csp).toContain("img-src 'self' data:");
    expect(csp).toContain("object-src 'none'");
    expect(csp).not.toContain('open-meteo.com');
    expect(csp).not.toContain('googleapis.com');
  });

  it('defines required security headers including CSP, HSTS, nosniff, COOP, and CORP', () => {
    expect(SECURITY_HEADERS.length).toBeGreaterThanOrEqual(8);
    expect(SECURITY_HEADERS_MAP['Content-Security-Policy']).toBeDefined();
    expect(SECURITY_HEADERS_MAP['Strict-Transport-Security']).toBeDefined();
    expect(SECURITY_HEADERS_MAP['X-Content-Type-Options']).toBe('nosniff');
    expect(SECURITY_HEADERS_MAP['X-Frame-Options']).toBe('DENY');
    expect(SECURITY_HEADERS_MAP['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
    expect(SECURITY_HEADERS_MAP['Permissions-Policy']).toContain('geolocation=(self)');
    expect(SECURITY_HEADERS_MAP['Cross-Origin-Opener-Policy']).toBe('same-origin');
    expect(SECURITY_HEADERS_MAP['Cross-Origin-Resource-Policy']).toBe('same-origin');
  });

  it('applies all security headers onto a Headers instance', () => {
    const headers = new Headers();
    applySecurityHeaders(headers);

    expect(headers.get('x-content-type-options')).toBe('nosniff');
    expect(headers.get('x-frame-options')).toBe('DENY');
    expect(headers.get('content-security-policy')).toContain("default-src 'self'");
    expect(headers.get('strict-transport-security')).toContain('max-age=');
  });

  it('applies custom nonce to Content-Security-Policy header when provided', () => {
    const headers = new Headers();
    applySecurityHeaders(headers, 'test-nonce-1234');
    expect(headers.get('content-security-policy')).toContain("'nonce-test-nonce-1234'");
  });
});
