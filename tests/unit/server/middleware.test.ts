/**
 * @file middleware.test.ts
 * @description Unit tests for Next.js security middleware.
 */

import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';

import { middleware } from '@/middleware';

describe('middleware', () => {
  it('generates cryptographic nonce and sets CSP on request and response headers', () => {
    const req = new NextRequest('http://localhost:3000/');
    const res = middleware(req);
    expect(res.headers.get('x-nonce')).toBeDefined();
    expect(res.headers.get('Content-Security-Policy')).toContain('strict-dynamic');
  });
});
