/**
 * @file ChecklistItem.tsx
 * @description Accessible toggleable checkbox row for an individual catalog intervention.
 */

import type React from 'react';

import { Badge } from '@/components/ui/Badge';
import type { ActionCatalogEntry } from '@/domain/catalog/types';

export interface ChecklistItemProps {
  readonly action: ActionCatalogEntry;
  readonly isChecked: boolean;
  readonly onToggle: () => void;
}

export function ChecklistItem({
  action,
  isChecked,
  onToggle,
}: ChecklistItemProps): React.JSX.Element {
  const checkboxId = `whatif-check-${action.id}`;

  return (
    <div
      className={`flex items-center justify-between gap-3 p-2.5 rounded-lg border transition-colors ${
        isChecked
          ? 'border-primary/40 bg-primary/5'
          : 'border-stone-200 dark:border-stone-800 bg-white/40 dark:bg-stone-900/40 opacity-70'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <input
          id={checkboxId}
          type="checkbox"
          checked={isChecked}
          onChange={onToggle}
          className="h-4 w-4 rounded border-stone-300 text-primary accent-primary cursor-pointer"
        />
        <label htmlFor={checkboxId} className="text-xs sm:text-sm font-medium cursor-pointer">
          {action.title}
        </label>
      </div>

      <Badge variant="accent" size="sm">
        -{action.coefficients.pm25ExposureReductionPct.high}% PM2.5
      </Badge>
    </div>
  );
}
