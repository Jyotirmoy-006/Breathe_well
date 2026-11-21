/**
 * @file SubPollutantsMatrix.tsx
 * @description Accessible pollutant breakdown grid displaying PM2.5, PM10, and NO2.
 */

import type React from 'react';

export interface SubPollutantsMatrixProps {
  readonly pm25: number;
  readonly pm10: number;
  readonly no2: number;
}

export function SubPollutantsMatrix({
  pm25,
  pm10,
  no2,
}: SubPollutantsMatrixProps): React.JSX.Element {
  return (
    <div className="mt-4 grid grid-cols-3 gap-2 w-full pt-3 border-t border-stone-200 dark:border-stone-800 text-center">
      <div>
        <span className="text-[10px] text-stone-600 dark:text-stone-400 block font-medium">
          PM2.5
        </span>
        <span className="text-xs sm:text-sm font-bold font-mono">{pm25} µg/m³</span>
      </div>
      <div>
        <span className="text-[10px] text-stone-600 dark:text-stone-400 block font-medium">
          PM10
        </span>
        <span className="text-xs sm:text-sm font-bold font-mono">{pm10} µg/m³</span>
      </div>
      <div>
        <span className="text-[10px] text-stone-600 dark:text-stone-400 block font-medium">
          NO₂
        </span>
        <span className="text-xs sm:text-sm font-bold font-mono">{no2} µg/m³</span>
      </div>
    </div>
  );
}
