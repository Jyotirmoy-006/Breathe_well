/**
 * @file types.ts
 * @description Types for the 48-hour timeline forecast, scrubber states, and window analysis.
 */

import type { HourlyAirQualityReading } from '@/domain/aqi';
import type { TimelineWindows } from '@/domain/planner/types';

export type TimelineHour = HourlyAirQualityReading;

export interface TimelineSectionProps {
  readonly hourly: readonly TimelineHour[];
  readonly windows: TimelineWindows;
  readonly selectedIndex: number;
  readonly onSelectIndex: (index: number) => void;
  readonly locationName?: string | undefined;
  readonly className?: string;
}
