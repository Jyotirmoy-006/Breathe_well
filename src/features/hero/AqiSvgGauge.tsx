/**
 * @file AqiSvgGauge.tsx
 * @description SVG 240-degree radial progress gauge with center AQI and CPCB tier readout.
 */

import type React from 'react';

import type { AqiCategory } from '@/domain/aqi/constants';

import { AqiCenterReadout } from './AqiCenterReadout';

export interface AqiSvgGaugeProps {
  readonly aqi: number;
  readonly category: AqiCategory;
}

const MAX_AQI_SCALE = 500;
const ARC_DASHARRAY = 335;

export function AqiSvgGauge({ aqi, category }: AqiSvgGaugeProps): React.JSX.Element {
  const progressRatio = Math.min(1, aqi / MAX_AQI_SCALE);
  const strokeDash = Math.min(ARC_DASHARRAY, progressRatio * ARC_DASHARRAY);

  return (
    <div className="relative w-48 h-48 sm:w-56 sm:h-56">
      <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          strokeDasharray="335 500"
          strokeDashoffset="-84"
          className="text-stone-200 dark:text-stone-800"
        />
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          strokeDasharray={`${String(strokeDash)} 500`}
          strokeDashoffset="-84"
          strokeLinecap="round"
          className="text-[#1A5341] dark:text-[#2DD4BF] transition-all duration-700 ease-out"
        />
      </svg>
      <AqiCenterReadout aqi={aqi} category={category} />
    </div>
  );
}
