/**
 * @file AqiCenterReadout.tsx
 * @description Center readout overlay displaying CPCB AQI number and category badge.
 */

import type React from 'react';

import { Badge } from '@/components/ui/Badge';
import type { AqiCategory } from '@/domain/aqi/constants';

export interface AqiCenterReadoutProps {
  readonly aqi: number;
  readonly category: AqiCategory;
}

export function AqiCenterReadout({ aqi, category }: AqiCenterReadoutProps): React.JSX.Element {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
      <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-600 dark:text-stone-400">
        CPCB AQI
      </span>
      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight font-serif text-stone-900 dark:text-stone-100">
        {aqi}
      </span>
      <div className="mt-1">
        <Badge variant={category} size="sm">
          {category}
        </Badge>
      </div>
    </div>
  );
}
