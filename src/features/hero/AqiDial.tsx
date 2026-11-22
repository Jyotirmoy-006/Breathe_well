/**
 * @file AqiDial.tsx
 * @description Accessible custom SVG circular gauge dial for CPCB AQI, PM2.5, and WHO multiples.
 */

import type React from 'react';

import { AlertTriangleIcon } from '@/components/ui';
import type { AqiCategory } from '@/domain/aqi/constants';

import { AqiSvgGauge } from './AqiSvgGauge';
import { SubPollutantsMatrix } from './SubPollutantsMatrix';

export interface AqiDialProps {
  readonly pm25: number;
  readonly pm10: number;
  readonly no2: number;
  readonly aqi: number;
  readonly category: AqiCategory;
  readonly whoMultiple: number;
  readonly className?: string;
}

const ROUNDING_PRECISION = 10;

/**
 * Hand-crafted SVG radial gauge displaying real-time pollutant levels.
 */
export function AqiDial({
  pm25,
  pm10,
  no2,
  aqi,
  category,
  whoMultiple,
  className = '',
}: AqiDialProps): React.JSX.Element {
  const roundedWho = Math.round(whoMultiple * ROUNDING_PRECISION) / ROUNDING_PRECISION;

  return (
    <div
      role="img"
      aria-label={`Current air quality index: ${String(aqi)}, category ${category}, PM2.5 ${String(pm25)} µg/m³, which is ${String(roundedWho)} times the WHO 24-hour guideline`}
      className={`relative flex flex-col items-center justify-center p-6 bg-white/70 dark:bg-stone-900/70 rounded-2xl border border-stone-300 dark:border-stone-800 shadow-sm ${className}`}
    >
      <AqiSvgGauge aqi={aqi} category={category} />
      <div className="mt-2 text-center">
        <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
          <AlertTriangleIcon className="h-3.5 w-3.5 inline mr-1 text-amber-600 dark:text-amber-400 align-text-bottom" />
          {roundedWho}× WHO 24h Guideline
        </p>
      </div>
      <SubPollutantsMatrix pm25={pm25} pm10={pm10} no2={no2} />
    </div>
  );
}
