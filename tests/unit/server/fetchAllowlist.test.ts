/**
 * @file fetchAllowlist.test.ts
 * @description Unit tests for outbound fetch allowlisting, SSRF protection, timeout, and size limits.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';

import {
  FetchAllowlistError,
  fetchJsonWithAllowlist,
  fetchWithAllowlist,
  isAllowedUrl,
} from '@/server/security/fetchAllowlist';

describe('isAllowedUrl', () => {
  it('permits authorized Open-Meteo domains and subdomains', () => {
    expect(isAllowedUrl('https://api.open-meteo.com/v1/forecast')).toBe(true);
    expect(isAllowedUrl('https://air-quality-api.open-meteo.com/v1/air-quality')).toBe(true);
    expect(isAllowedUrl('https://geocoding-api.open-meteo.com/v1/search')).toBe(true);
    expect(isAllowedUrl('https://open-meteo.com/en')).toBe(true);
  });

  it('permits Google Generative Language API endpoint', () => {
    expect(
      isAllowedUrl('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash'),
    ).toBe(true);
  });

  it('enforces HTTPS only, rejecting plaintext HTTP even for allowlisted domains', () => {
    expect(isAllowedUrl('http://api.open-meteo.com/v1/forecast')).toBe(false);
    expect(isAllowedUrl('http://open-meteo.com')).toBe(false);
  });

  it('rejects unauthorized external hostnames', () => {
    expect(isAllowedUrl('https://example.com')).toBe(false);
    expect(isAllowedUrl('https://malicious-domain.org/data')).toBe(false);
    expect(isAllowedUrl('https://open-meteo.com.attacker.com')).toBe(false);
  });

  it('rejects internal and loopback IP addresses (SSRF defense)', () => {
    expect(isAllowedUrl('http://127.0.0.1:8080/admin')).toBe(false);
    expect(isAllowedUrl('http://169.254.169.254/latest/meta-data')).toBe(false);
    expect(isAllowedUrl('http://localhost:3000')).toBe(false);
  });

  it('rejects URLs with embedded user credentials', () => {
    expect(isAllowedUrl('https://admin:secret@api.open-meteo.com')).toBe(false);
  });

  it('rejects malformed or non-http protocols', () => {
    expect(isAllowedUrl('ftp://api.open-meteo.com')).toBe(false);
    expect(isAllowedUrl('javascript:alert(1)')).toBe(false);
    expect(isAllowedUrl('not-a-valid-url')).toBe(false);
  });
});

describe('fetchWithAllowlist', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('passes redirect: error to fetch options to prevent open redirect abuse', async () => {
    let capturedInit: RequestInit | undefined;
    globalThis.fetch = vi.fn().mockImplementation((_url, init?: RequestInit) => {
      capturedInit = init;
      return Promise.resolve(new Response('{"ok":true}', { status: 200 }));
    });

    await fetchWithAllowlist('https://api.open-meteo.com/v1/forecast');
    expect(capturedInit?.redirect).toBe('error');
  });

  it('throws DOMAIN_NOT_ALLOWED before network dispatch for forbidden hosts', async () => {
    await expect(fetchWithAllowlist('https://forbidden-site.net/data')).rejects.toThrow(
      FetchAllowlistError,
    );

    try {
      await fetchWithAllowlist('https://forbidden-site.net/data');
    } catch (err: unknown) {
      if (err instanceof FetchAllowlistError) {
        expect(err.code).toBe('DOMAIN_NOT_ALLOWED');
      }
    }
  });

  it('aborts and throws TIMEOUT when network response exceeds timeout threshold', async () => {
    globalThis.fetch = vi.fn().mockImplementation((_url, init?: RequestInit) => {
      return new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          const abortError = new Error('The operation was aborted');
          abortError.name = 'AbortError';
          reject(abortError);
        });
      });
    });

    await expect(
      fetchWithAllowlist('https://api.open-meteo.com/v1/forecast', undefined, { timeoutMs: 50 }),
    ).rejects.toThrow(FetchAllowlistError);

    try {
      await fetchWithAllowlist('https://api.open-meteo.com/v1/forecast', undefined, {
        timeoutMs: 50,
      });
    } catch (err: unknown) {
      if (err instanceof FetchAllowlistError) {
        expect(err.code).toBe('TIMEOUT');
      }
    }
  });
});

describe('fetchJsonWithAllowlist', () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('returns parsed JSON when response is ok and within size limit', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ status: 'ok', data: 42 }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const raw = await fetchJsonWithAllowlist('https://api.open-meteo.com/v1/forecast');
    const data = z.object({ status: z.string(), data: z.number() }).parse(raw);
    expect(data.status).toBe('ok');
    expect(data.data).toBe(42);
  });

  it('throws HTTP_ERROR when remote server returns non-2xx status', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue(new Response('Bad Gateway', { status: 502 }));

    await expect(fetchJsonWithAllowlist('https://api.open-meteo.com/v1/forecast')).rejects.toThrow(
      FetchAllowlistError,
    );
  });

  it('throws RESPONSE_TOO_LARGE when content-length header exceeds cap', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response('{}', {
        status: 200,
        headers: { 'content-length': '2000000' },
      }),
    );

    await expect(
      fetchJsonWithAllowlist('https://api.open-meteo.com/v1/forecast', undefined, {
        maxBytes: 1000,
      }),
    ).rejects.toThrow(FetchAllowlistError);
  });

  it('streams response body with running byte counter and cancels stream when exceeding cap', async () => {
    let cancelled = false;
    const chunk1 = new TextEncoder().encode('{"items":[');
    const chunk2 = new TextEncoder().encode(
      '"large-payload-chunk-that-will-tip-the-byte-limit-over-budget"',
    );
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(chunk1);
        controller.enqueue(chunk2);
      },
      cancel() {
        cancelled = true;
      },
    });

    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(stream, {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    await expect(
      fetchJsonWithAllowlist('https://api.open-meteo.com/v1/forecast', undefined, {
        maxBytes: 25,
      }),
    ).rejects.toThrow(FetchAllowlistError);

    expect(cancelled).toBe(true);
  });

  it('reads response safely when body stream is absent (response.text fallback)', async () => {
    const { readResponseBodyWithLimit } = await import('@/server/security/streamReader');
    const dummyResponse = {
      status: 200,
      headers: new Headers(),
      body: null,
      text: () => Promise.resolve('{"data": 1}'),
    } as unknown as Response;

    const text = await readResponseBodyWithLimit(dummyResponse, 100);
    expect(text).toBe('{"data": 1}');

    await expect(readResponseBodyWithLimit(dummyResponse, 5)).rejects.toThrow(FetchAllowlistError);
  });
});
