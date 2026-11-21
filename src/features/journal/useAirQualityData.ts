/**
 * @file useAirQualityData.ts
 * @description Hook managing air quality polling, timeline derivation, and atmospheric explainer fetching.
 */

'use client';

import { useEffect, useState } from 'react';

import type { WeatherExplainer } from '../../server/providers/openMeteoForecast';
import type { LiveAirMetrics } from '../hero/types';
import type { LocationItem } from '../location/types';
import type { TimelineHour } from '../timeline/types';

import {
  BASELINE_LIVE_METRICS,
  computeBaselineWindows,
  generateBaselineHourly,
} from './journalBaseline';

const INITIAL_HOURLY = generateBaselineHourly();
const INITIAL_WINDOWS = computeBaselineWindows(INITIAL_HOURLY);

interface AirQualityApiResponse {
  readonly live: LiveAirMetrics;
  readonly hourly: readonly TimelineHour[];
  readonly weatherExplainer?: WeatherExplainer | null;
}

export function useAirQualityData(location: LocationItem) {
  const [liveMetrics, setLiveMetrics] = useState<LiveAirMetrics>(BASELINE_LIVE_METRICS);
  const [hourly, setHourly] = useState<readonly TimelineHour[]>(INITIAL_HOURLY);
  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [weatherExplainer, setWeatherExplainer] = useState<WeatherExplainer | null | undefined>(
    null,
  );

  useEffect(() => {
    const controller = new AbortController();
    void fetch(
      `/api/air-quality?lat=${String(location.latitude)}&lon=${String(location.longitude)}`,
      { signal: controller.signal },
    )
      .then(async (res) => {
        if (!res.ok) throw new Error('Failed to fetch air quality');
        return res.json() as Promise<AirQualityApiResponse>;
      })
      .then((data) => {
        setLiveMetrics(data.live);
        if (data.hourly.length > 0) {
          setHourly(data.hourly);
          setWindows(computeBaselineWindows(data.hourly));
        }
        if (data.weatherExplainer !== undefined) setWeatherExplainer(data.weatherExplainer);
      })
      .catch(() => {
        // Fallback safely preserved
      });

    return () => {
      controller.abort();
    };
  }, [location]);

  return { liveMetrics, hourly, windows, weatherExplainer };
}
