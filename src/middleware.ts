/**
 * @file middleware.ts
 * @description Next.js middleware generating per-request nonces and applying strict CSP and security headers.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { applySecurityHeaders, generateContentSecurityPolicy } from '@/server/security/headers';

/**
 * Handles incoming requests, generating a cryptographic nonce for Content-Security-Policy.
 */
export function middleware(request: NextRequest): NextResponse {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const cspHeader = generateContentSecurityPolicy(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', cspHeader);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  applySecurityHeaders(response.headers, nonce);
  response.headers.set('x-nonce', nonce);

  return response;
}

export const config = {
  matcher: [
    {
      source: '/((?!_next/static|_next/image|favicon.ico).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
};
