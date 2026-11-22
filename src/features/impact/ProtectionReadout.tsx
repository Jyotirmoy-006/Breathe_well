/**
 * @file ProtectionReadout.tsx
 * @description Header block for the simulated protection exposure meter.
 */

import type React from 'react';

import { Badge } from '@/components/ui/Badge';
import type { CombinedImpact } from '@/domain/impact/types';

export interface ProtectionReadoutProps {
  readonly impact: CombinedImpact;
  readonly doseRangeFormatted?: string | undefined;
}

export function ProtectionReadout({
  impact,
  doseRangeFormatted,
}: ProtectionReadoutProps): React.JSX.Element {
  const highReduction = impact.exposureReductionPct.high;
  const lowReduction = impact.exposureReductionPct.low;

  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <span className="text-xs uppercase tracking-wider font-semibold text-stone-600 dark:text-stone-400">
          Simulated Protection
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-primary">
          {lowReduction}% - {highReduction}%
        </h3>
        <p className="text-xs text-stone-600 dark:text-stone-400">
          Estimated reduction in inhaled PM2.5 exposure
        </p>
        {doseRangeFormatted && (
          <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-300 font-medium">
            Estimated daily inhaled dose:{' '}
            <span className="font-semibold text-primary">{doseRangeFormatted}</span>
          </p>
        )}
      </div>
      <Badge variant={impact.actionCount > 0 ? 'Good' : 'neutral'} size="md">
        {impact.actionCount} active action{impact.actionCount !== 1 ? 's' : ''}
      </Badge>
    </div>
  );
}
