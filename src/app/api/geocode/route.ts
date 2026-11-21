/**
 * @file route.ts
 * @description Geocoding API endpoint providing city and locality search.
 * Rate limited per IP and validated with Zod.
 */

import { type NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

import { searchLocations } from '@/server/providers/openMeteoGeocoding';
import { geocodeRateLimiter, getClientIp } from '@/server/security/rateLimiter';

const querySchema = z.string().min(2).max(100);

const coordinatesSchema = z.object({
  lat: z
    .string()
    .trim()
    .min(1)
    .transform((val, ctx) => {
      const num = Number(val);
      if (Number.isNaN(num) || num < -90 || num > 90) {
        ctx.addIssue({ code: 'custom', message: 'Invalid latitude' });
        return z.NEVER;
      }
      return num;
    }),
  lon: z
    .string()
    .trim()
    .min(1)
    .transform((val, ctx) => {
      const num = Number(val);
      if (Number.isNaN(num) || num < -180 || num > 180) {
        ctx.addIssue({ code: 'custom', message: 'Invalid longitude' });
        return z.NEVER;
      }
      return num;
    }),
});

function validateOptionalCoordinates(searchParams: URLSearchParams): NextResponse | null {
  const rawLat = searchParams.get('lat');
  const rawLon = searchParams.get('lon');
  if (rawLat === null && rawLon === null) {
    return null;
  }
  const parsed = coordinatesSchema.safeParse({ lat: rawLat, lon: rawLon });
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid coordinates. Latitude [-90, 90], Longitude [-180, 180].' },
      { status: 400 },
    );
  }
  return null;
}

/**
 * GET /api/geocode?q=...
 * Searches cities and locations matching the given query string.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const clientIp = getClientIp(request.headers);
  const rateLimit = geocodeRateLimiter.check(clientIp);

  if (!rateLimit.allowed) {
    const retryAfterSec = Math.ceil(rateLimit.resetMs / 1000);
    return NextResponse.json(
      { error: 'Rate limit exceeded. Try again later.' },
      { status: 429, headers: { 'Retry-After': String(retryAfterSec) } },
    );
  }

  const coordError = validateOptionalCoordinates(request.nextUrl.searchParams);
  if (coordError) {
    return coordError;
  }

  const rawQuery = request.nextUrl.searchParams.get('q');
  if (rawQuery === null) {
    return NextResponse.json({ error: 'Missing search query parameter q.' }, { status: 400 });
  }

  const parsed = querySchema.safeParse(rawQuery.trim());
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Search query must be between 2 and 100 characters.' },
      { status: 400 },
    );
  }

  const result = await searchLocations(parsed.data);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }

  return NextResponse.json(
    { locations: result.value },
    { headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=300' } },
  );
}
