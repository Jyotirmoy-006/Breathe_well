/**
 * @file ActionCardBadges.tsx
 * @description Strip of badges indicating PM2.5 reduction, carbon savings, cost, and effort.
 */

import type React from 'react';

import { Badge } from '../../components/ui/Badge';
import type { ActionCatalogEntry } from '../../domain/catalog/types';

const EFFORT_LABELS: Record<number, string> = {
  1: 'Low Effort',
  2: 'Med Effort',
  3: 'High Effort',
};

const COST_LABELS: Record<string, string> = {
  free: 'Free',
  low: 'Low Cost',
  medium: 'Med Cost',
  high: 'High Cost',
};

export interface ActionCardBadgesProps {
  readonly action: ActionCatalogEntry;
}

export function ActionCardBadges({ action }: ActionCardBadgesProps): React.JSX.Element {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-100 dark:border-stone-800">
      <Badge variant="accent" size="sm">
        {action.coefficients.pm25ExposureReductionPct.high}% lower PM2.5
      </Badge>
      {action.coefficients.co2eKgPerWeek.high > 0 && (
        <Badge variant="Good" size="sm">
          {action.coefficients.co2eKgPerWeek.high} kg CO₂e/wk
        </Badge>
      )}
      <Badge variant="neutral" size="sm">
        {COST_LABELS[action.cost] ?? action.cost}
      </Badge>
      <Badge variant="neutral" size="sm">
        {EFFORT_LABELS[action.effort] ?? `Effort ${String(action.effort)}`}
      </Badge>
    </div>
  );
}
