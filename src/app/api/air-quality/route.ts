/**
 * @file route.ts
 * @description Air quality API endpoint returning real-time metrics, 48h forecast, and weather explainer.
 * Rate limited per IP, validated with Zod, and cached at edge.
 */

import { type NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

import { analyzeTimelineWindows } from '@/domain/planner/bestWindow';
import type { TimelineForecastPoint } from '@/domain/planner/bestWindow';
import { createPm25UgM3 } from '@/domain/types';
import type { AirQualityForecastData } from '@/server/providers/openMeteoAirQuality';
import { fetchAirQualityForecast } from '@/server/providers/openMeteoAirQuality';
import type { WeatherExplainer } from '@/server/providers/openMeteoForecast';
import { fetchWeatherExplainer } from '@/server/providers/openMeteoForecast';
import { airQualityRateLimiter, getClientIp } from '@/server/security/rateLimiter';

const latitudeSchema = z
  .string()
  .trim()
  .min(1)
  .transform((val, ctx) => {
    const num = Number(val);
    if (Number.isNaN(num) || num < -90 || num > 90) {
      ctx.addIssue({
        code: 'custom',
        message: 'Latitude must be between -90 and 90.',
      });
      return z.NEVER;
    }
    return num;
  });

const longitudeSchema = z
  .string()
  .trim()
  .min(1)
  .transform((val, ctx) => {
    const num = Number(val);
    if (Number.isNaN(num) || num < -180 || num > 180) {
      ctx.addIssue({
        code: 'custom',
        message: 'Longitude must be between -180 and 180.',
      });
      return z.NEVER;
    }
    return num;
  });

const coordinatesSchema = z.object({
  lat: latitudeSchema,
  lon: longitudeSchema,
});

const ATTRIBUTION_INFO = {
  source: 'Open-Meteo',
  url: 'https://open-meteo.com/',
  notice: 'Weather and air quality data courtesy of Open-Meteo.com under CC BY 4.0',
} as const;

function checkRateLimit(headers: Headers): { allowed: boolean; retryAfter: number } {
  const clientIp = getClientIp(headers);
  const check = airQualityRateLimiter.check(clientIp);
  return {
    allowed: check.allowed,
    retryAfter: Math.ceil(check.resetMs / 1000),
  };
}

function buildPayload(forecast: AirQualityForecastData, weatherExplainer: WeatherExplainer | null) {
  const timeline: TimelineForecastPoint[] = forecast.hourly.map((h) => ({
    hourIso: h.hourIso,
    pm25: createPm25UgM3(h.pm25),
  }));
  const windows = analyzeTimelineWindows(timeline);

  return {
    live: forecast.live,
    hourly: forecast.hourly,
    cpcbCategory: forecast.live.cpcbCategory,
    whoMultiple: forecast.live.whoMultiple,
    weatherExplainer,
    windows,
    attribution: ATTRIBUTION_INFO,
  };
}

/**
 * GET /api/air-quality?lat=...&lon=...
 * Returns live AQI, 48-hour forecast, timeline windows, and atmospheric explainer.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const rateLimit = checkRateLimit(request.headers);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Try again later.' },
      { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } },
    );
  }

  const rawLat = request.nextUrl.searchParams.get('lat');
  const rawLon = request.nextUrl.searchParams.get('lon');
  const parsed = coordinatesSchema.safeParse({ lat: rawLat, lon: rawLon });

  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid coordinates. Latitude [-90, 90], Longitude [-180, 180].' },
      { status: 400 },
    );
  }

  const { lat, lon } = parsed.data;
  const [aqResult, weatherResult] = await Promise.all([
    fetchAirQualityForecast(lat, lon),
    fetchWeatherExplainer(lat, lon),
  ]);

  if (!aqResult.ok) {
    return NextResponse.json({ error: aqResult.error }, { status: 502 });
  }

  const weatherExplainer = weatherResult.ok ? weatherResult.value : null;
  return NextResponse.json(buildPayload(aqResult.value, weatherExplainer), {
    headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=300' },
  });
}
