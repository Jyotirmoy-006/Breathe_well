/**
 * @file useAirQualityData.ts
 * @description Hook managing air quality polling, timeline derivation, and atmospheric explainer fetching.
 */

'use client';

import { useEffect, useState } from 'react';

import { computeCpcbCategory } from '@/domain/aqi/category';
import { createPm25UgM3 } from '@/domain/types';
import type { WeatherExplainer } from '@/domain/weather';
import type { LiveAirMetrics } from '@/features/hero/types';
import type { LocationItem } from '@/features/location/types';
import type { TimelineHour } from '@/features/timeline/types';

import {
  BASELINE_LIVE_METRICS,
  computeBaselineWindows,
  generateBaselineHourly,
} from './journalBaseline';

const INITIAL_HOURLY = generateBaselineHourly();
const INITIAL_WINDOWS = computeBaselineWindows(INITIAL_HOURLY);

interface RawLiveMetrics {
  readonly currentPm25?: number | undefined;
  readonly pm25?: number | undefined;
  readonly currentPm10?: number | undefined;
  readonly pm10?: number | undefined;
  readonly currentNo2?: number | undefined;
  readonly no2?: number | undefined;
  readonly aqi?: number | undefined;
  readonly cpcbSubIndex?: number | undefined;
  readonly cpcbCategory?: LiveAirMetrics['cpcbCategory'] | undefined;
  readonly whoMultiple?: number | undefined;
  readonly recordedAtIso?: string | undefined;
}

interface AirQualityApiResponse {
  readonly live: RawLiveMetrics;
  readonly hourly: readonly TimelineHour[];
  readonly weatherExplainer?: WeatherExplainer | null;
}

function pickMetricNumber(
  primary: number | undefined,
  secondary: number | undefined,
  fallback: number,
): number {
  return primary ?? secondary ?? fallback;
}

const WHO_PM25_ANNUAL_GUIDELINE = 15;

/** Maps both `/api/air-quality` (`LiveAirQualitySummary`) and `LiveAirMetrics` payloads cleanly. */
export function normalizeLiveMetrics(
  raw: RawLiveMetrics,
  fallback: LiveAirMetrics = BASELINE_LIVE_METRICS,
): LiveAirMetrics {
  const currentPm25 = pickMetricNumber(raw.currentPm25, raw.pm25, fallback.currentPm25);
  return {
    currentPm25,
    currentPm10: pickMetricNumber(raw.currentPm10, raw.pm10, fallback.currentPm10),
    currentNo2: pickMetricNumber(raw.currentNo2, raw.no2, fallback.currentNo2),
    aqi: pickMetricNumber(raw.aqi, raw.cpcbSubIndex, fallback.aqi),
    cpcbCategory: raw.cpcbCategory ?? computeCpcbCategory(createPm25UgM3(currentPm25)),
    whoMultiple: raw.whoMultiple ?? Math.round((currentPm25 / WHO_PM25_ANNUAL_GUIDELINE) * 10) / 10,
    recordedAtIso: raw.recordedAtIso ?? fallback.recordedAtIso,
  };
}

export function useAirQualityData(location: LocationItem) {
  const [liveMetrics, setLiveMetrics] = useState<LiveAirMetrics>(BASELINE_LIVE_METRICS);
  const [hourly, setHourly] = useState<readonly TimelineHour[]>(INITIAL_HOURLY);
  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [weatherExplainer, setWeatherExplainer] = useState<WeatherExplainer | null | undefined>(
    null,
  );
  const [isFallback, setIsFallback] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const url = `/api/air-quality?lat=${String(location.latitude)}&lon=${String(location.longitude)}`;
    void fetch(url, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error('fetch failed');
        return res.json() as Promise<AirQualityApiResponse>;
      })
      .then((data) => {
        setLiveMetrics(normalizeLiveMetrics(data.live, BASELINE_LIVE_METRICS));
        if (data.hourly.length > 0) {
          setHourly(data.hourly);
          setWindows(computeBaselineWindows(data.hourly));
        }
        if (data.weatherExplainer !== undefined) setWeatherExplainer(data.weatherExplainer);
        setIsFallback(false);
      })
      .catch(() => {
        setIsFallback(true);
      });

    return () => {
      controller.abort();
    };
  }, [location]);

  return { liveMetrics, hourly, windows, weatherExplainer, isFallback };
}
