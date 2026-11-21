/**
 * @file ImpactActionChecklist.tsx
 * @description Interactive checklist enabling real-time toggling of interventions for What-If simulation.
 */

import type React from 'react';

import { Button } from '../../components/ui/Button';
import type { ActionCatalogEntry } from '../../domain/catalog/types';

import { ChecklistItem } from './ChecklistItem';

interface ChecklistProps {
  readonly allActions: readonly ActionCatalogEntry[];
  readonly selectedActionIds: ReadonlySet<string>;
  readonly onToggleAction: (id: string) => void;
  readonly onSelectAll: () => void;
  readonly onDeselectAll: () => void;
}

/**
 * Interactive checklist component for exploring combinational health outcomes.
 */
export function ImpactActionChecklist({
  allActions,
  selectedActionIds,
  onToggleAction,
  onSelectAll,
  onDeselectAll,
}: ChecklistProps): React.JSX.Element {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-stone-600 dark:text-stone-400">
          Toggle actions to simulate personal impact:
        </span>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={onSelectAll}>
            Select all
          </Button>
          <Button variant="ghost" size="sm" onClick={onDeselectAll}>
            Reset
          </Button>
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
        {allActions.map((action) => (
          <ChecklistItem
            key={action.id}
            action={action}
            isChecked={selectedActionIds.has(action.id)}
            onToggle={() => {
              onToggleAction(action.id);
            }}
          />
        ))}
      </div>
    </div>
  );
}
