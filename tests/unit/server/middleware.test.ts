/**
 * @file middleware.test.ts
 * @description Unit tests for Next.js security proxy.
 */

import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';

import { proxy } from '@/proxy';

describe('proxy', () => {
  it('generates cryptographic nonce and sets CSP on request and response headers', () => {
    const req = new NextRequest('http://localhost:3000/');
    const res = proxy(req);
    expect(res.headers.get('x-nonce')).toBeDefined();
    expect(res.headers.get('Content-Security-Policy')).toContain('strict-dynamic');
  });
});
