/**
 * @file CarbonMetricsGrid.tsx
 * @description Grid showing weekly and annualized estimated carbon emission offsets.
 */

import type React from 'react';

import type { CombinedImpact } from '../../domain/impact/types';

export interface CarbonMetricsGridProps {
  readonly impact: CombinedImpact;
}

export function CarbonMetricsGrid({ impact }: CarbonMetricsGridProps): React.JSX.Element {
  return (
    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-center">
      <div className="p-2.5 rounded-xl bg-stone-100/70 dark:bg-stone-800/50">
        <span className="text-[11px] text-stone-600 dark:text-stone-400 block font-medium">
          Weekly Carbon Averted
        </span>
        <span className="text-base sm:text-lg font-bold font-mono text-stone-900 dark:text-stone-100">
          {impact.co2eKgPerWeek.high} kg CO₂e
        </span>
      </div>
      <div className="p-2.5 rounded-xl bg-stone-100/70 dark:bg-stone-800/50">
        <span className="text-[11px] text-stone-600 dark:text-stone-400 block font-medium">
          Annualized Impact
        </span>
        <span className="text-base sm:text-lg font-bold font-mono text-stone-900 dark:text-stone-100">
          {impact.co2eKgPerYear.high} kg CO₂e
        </span>
      </div>
    </div>
  );
}
