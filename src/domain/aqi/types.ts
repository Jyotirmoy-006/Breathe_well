/**
 * @file types.ts
 * @description Types for hourly air quality readings, sub-indices, and real-time summaries.
 */

import type { AqiCategory } from './constants';

/** Individual hourly air quality reading with computed CPCB metrics. */
export interface HourlyAirQualityReading {
  readonly hourIso: string;
  readonly pm25: number;
  readonly pm10?: number | undefined;
  readonly no2?: number | undefined;
  readonly usAqi?: number | undefined;
  readonly cpcbSubIndex: number;
  readonly cpcbCategory: AqiCategory;
  readonly whoMultiple: number;
}

/** Real-time or latest available air quality summary. */
export interface LiveAirQualitySummary {
  readonly pm25: number;
  readonly pm10?: number | undefined;
  readonly no2?: number | undefined;
  readonly usAqi?: number | undefined;
  readonly cpcbSubIndex: number;
  readonly cpcbCategory: AqiCategory;
  readonly verdict: string;
  readonly whoMultiple: number;
  readonly recordedAtIso: string;
}
