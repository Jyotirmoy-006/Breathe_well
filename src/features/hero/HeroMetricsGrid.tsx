/**
 * @file HeroMetricsGrid.tsx
 * @description Grid containing the radial AQI dial and plain-language health verdict.
 */

import type React from 'react';

import type { WeatherExplainer } from '@/server/providers/openMeteoForecast';

import { AqiDial } from './AqiDial';
import { HeroVerdict } from './HeroVerdict';
import type { LiveAirMetrics } from './types';

export interface HeroMetricsGridProps {
  readonly liveMetrics: LiveAirMetrics;
  readonly weatherExplainer?: WeatherExplainer | null | undefined;
  readonly planMode?: 'ai' | 'rule-based' | undefined;
  readonly planModeReason?: string | undefined;
}

export function HeroMetricsGrid({
  liveMetrics,
  weatherExplainer,
  planMode = 'rule-based',
  planModeReason,
}: HeroMetricsGridProps): React.JSX.Element {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
      <div className="md:col-span-5">
        <AqiDial
          pm25={liveMetrics.currentPm25}
          pm10={liveMetrics.currentPm10}
          no2={liveMetrics.currentNo2}
          aqi={liveMetrics.aqi}
          category={liveMetrics.cpcbCategory}
          whoMultiple={liveMetrics.whoMultiple}
        />
      </div>

      <div className="md:col-span-7">
        <HeroVerdict
          category={liveMetrics.cpcbCategory}
          weatherExplainer={weatherExplainer}
          planMode={planMode}
          planModeReason={planModeReason}
        />
      </div>
    </div>
  );
}
