/**
 * @file openMeteoAirQuality.ts
 * @description Provider for Open-Meteo Air Quality API.
 * Fetches 48-hour hourly pollutant data and derives CPCB AQI categories and WHO guidelines.
 */

import { z } from 'zod';

import {
  computeCpcbCategory,
  computeCpcbSubIndex,
  computeWhoMultiple,
  getAqiCategoryVerdict,
} from '@/domain/aqi';
import type { HourlyAirQualityReading, LiveAirQualitySummary } from '@/domain/aqi/types';
import { err, ok } from '@/domain/result';
import type { Result } from '@/domain/result';
import { createPm25UgM3 } from '@/domain/types';
import { fetchJsonWithAllowlist } from '@/server/security/fetchAllowlist';

export type { HourlyAirQualityReading, LiveAirQualitySummary };

const airQualityResponseSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  timezone: z.string(),
  hourly: z.object({
    time: z.array(z.string()),
    pm2_5: z.array(z.number().nullable()),
    pm10: z.array(z.number().nullable()).optional(),
    nitrogen_dioxide: z.array(z.number().nullable()).optional(),
    us_aqi: z.array(z.number().nullable()).optional(),
  }),
});

type RawAirQualityResponse = z.infer<typeof airQualityResponseSchema>;

/** Complete air quality forecast payload. */
export interface AirQualityForecastData {
  readonly latitude: number;
  readonly longitude: number;
  readonly timezone: string;
  readonly live: LiveAirQualitySummary;
  readonly hourly: readonly HourlyAirQualityReading[];
}

const BASE_AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality' as const;

interface RawHourSlice {
  readonly pm25: number | null;
  readonly pm10?: number | null | undefined;
  readonly no2?: number | null | undefined;
  readonly usAqi?: number | null | undefined;
}

function buildReading(time: string, raw: RawHourSlice): HourlyAirQualityReading {
  const pm25Value = raw.pm25 !== null && raw.pm25 >= 0 ? raw.pm25 : 0;
  const pm25Branded = createPm25UgM3(pm25Value);
  const cpcbCategory = computeCpcbCategory(pm25Branded);
  const cpcbSubIndex = computeCpcbSubIndex(pm25Branded);
  const whoMultiple = computeWhoMultiple(pm25Branded);

  return {
    hourIso: time,
    pm25: pm25Value,
    pm10: raw.pm10 ?? undefined,
    no2: raw.no2 ?? undefined,
    usAqi: raw.usAqi ?? undefined,
    cpcbSubIndex,
    cpcbCategory,
    whoMultiple,
  };
}

function extractRawHourSlice(hourly: RawAirQualityResponse['hourly'], i: number): RawHourSlice {
  return {
    pm25: hourly.pm2_5[i] ?? null,
    pm10: hourly.pm10?.[i] ?? null,
    no2: hourly.nitrogen_dioxide?.[i] ?? null,
    usAqi: hourly.us_aqi?.[i] ?? null,
  };
}

function extractReadings(raw: RawAirQualityResponse): HourlyAirQualityReading[] {
  const times = raw.hourly.time;
  const readings: HourlyAirQualityReading[] = [];

  for (let i = 0; i < times.length; i += 1) {
    const time = times[i];
    if (time) {
      readings.push(buildReading(time, extractRawHourSlice(raw.hourly, i)));
    }
  }
  return readings;
}

function buildLiveSummary(latest: HourlyAirQualityReading): LiveAirQualitySummary {
  return {
    pm25: latest.pm25,
    pm10: latest.pm10,
    no2: latest.no2,
    usAqi: latest.usAqi,
    cpcbSubIndex: latest.cpcbSubIndex,
    cpcbCategory: latest.cpcbCategory,
    verdict: getAqiCategoryVerdict(latest.cpcbCategory),
    whoMultiple: latest.whoMultiple,
    recordedAtIso: latest.hourIso,
  };
}

function transformRawResponse(raw: RawAirQualityResponse): AirQualityForecastData {
  const readings = extractReadings(raw);
  const fallback: HourlyAirQualityReading = {
    hourIso: new Date().toISOString(),
    pm25: 0,
    cpcbSubIndex: 0,
    cpcbCategory: 'Good',
    whoMultiple: 0,
  };
  const latest = readings[0] ?? fallback;

  return {
    latitude: raw.latitude,
    longitude: raw.longitude,
    timezone: raw.timezone,
    live: buildLiveSummary(latest),
    hourly: readings,
  };
}

const FORECAST_DAYS_COUNT = 2;

/**
 * Fetches 48-hour air quality predictions from Open-Meteo Air Quality API.
 *
 * @param latitude - Decimal latitude coordinate.
 * @param longitude - Decimal longitude coordinate.
 * @returns Result containing parsed forecast data or error message.
 */
export async function fetchAirQualityForecast(
  latitude: number,
  longitude: number,
): Promise<Result<AirQualityForecastData, string>> {
  const url = `${BASE_AIR_QUALITY_URL}?latitude=${String(latitude)}&longitude=${String(longitude)}&hourly=pm2_5,pm10,nitrogen_dioxide,us_aqi&forecast_days=${String(FORECAST_DAYS_COUNT)}&timezone=auto`;

  try {
    const rawData = await fetchJsonWithAllowlist<unknown>(url);
    const parsed = airQualityResponseSchema.safeParse(rawData);

    if (!parsed.success) {
      return err('Failed to parse air quality API response schema.');
    }

    return ok(transformRawResponse(parsed.data));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Air quality fetch failed.';
    return err(message);
  }
}
