/**
 * @file ActionCardHeader.tsx
 * @description Card header containing checkbox toggle, title, description, and expand button.
 */

import type React from 'react';

import { Button } from '../../components/ui/Button';
import type { ActionCatalogEntry } from '../../domain/catalog/types';

export interface ActionCardHeaderProps {
  readonly action: ActionCatalogEntry;
  readonly isSelected: boolean;
  readonly isExpanded: boolean;
  readonly onToggle: () => void;
  readonly onToggleExpand: () => void;
}

export function ActionCardHeader({
  action,
  isSelected,
  isExpanded,
  onToggle,
  onToggleExpand,
}: ActionCardHeaderProps): React.JSX.Element {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3 flex-1">
        <input
          id={`action-check-${action.id}`}
          type="checkbox"
          checked={isSelected}
          onChange={onToggle}
          className="mt-1 h-5 w-5 rounded border-stone-300 text-[#1A5341] accent-[#1A5341] dark:accent-[#2DD4BF] cursor-pointer"
        />
        <label htmlFor={`action-check-${action.id}`} className="cursor-pointer">
          <span className="block text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100">
            {action.title}
          </span>
          <p className="mt-1 text-xs text-stone-600 dark:text-stone-300">{action.description}</p>
        </label>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        aria-label={`Toggle details for ${action.title}`}
      >
        {isExpanded ? '▲' : '▼'}
      </Button>
    </div>
  );
}
