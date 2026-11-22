/**
 * @file ActionCardBadges.tsx
 * @description Strip of badges indicating PM2.5 reduction, carbon savings, cost, and effort.
 */

import type React from 'react';

import { Badge } from '@/components/ui/Badge';
import type { ActionCatalogEntry } from '@/domain/catalog/types';

import { PLAN_TRANSLATIONS } from './translations';
import type { PlanLocale } from './types';

export interface ActionCardBadgesProps {
  readonly action: ActionCatalogEntry;
  readonly locale?: PlanLocale | undefined;
}

export function ActionCardBadges({
  action,
  locale = 'en',
}: ActionCardBadgesProps): React.JSX.Element {
  const strings = PLAN_TRANSLATIONS[locale];
  const costLabel = strings.costLabels[action.cost] ?? action.cost;
  const effortLabel = strings.effortLabels[action.effort] ?? `Effort ${String(action.effort)}`;
  const isAssumption = action.coefficients.confidence === 'assumption';

  return (
    <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-100 dark:border-stone-800">
      <Badge variant="accent" size="sm">
        {action.coefficients.pm25ExposureReductionPct.high}% lower PM2.5
      </Badge>
      {isAssumption && (
        <Badge variant="neutral" size="sm" className="italic text-amber-700 dark:text-amber-400">
          (assumption)
        </Badge>
      )}
      {action.coefficients.co2eKgPerWeek.high > 0 && (
        <Badge variant="Good" size="sm">
          {action.coefficients.co2eKgPerWeek.high} kg CO₂e/wk
        </Badge>
      )}
      <Badge variant="neutral" size="sm">
        {costLabel}
      </Badge>
      <Badge variant="neutral" size="sm">
        {effortLabel}
      </Badge>
    </div>
  );
}
