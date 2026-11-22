/**
 * @file ImpactGrid.tsx
 * @description Layout grid presenting simulated protection meter alongside interactive action checklist.
 */

import type React from 'react';

import type { ActionCatalogEntry } from '@/domain/catalog/types';
import type { CombinedImpact } from '@/domain/impact/types';

import { ImpactActionChecklist } from './ImpactActionChecklist';
import { ImpactExposureMeter } from './ImpactExposureMeter';

export interface ImpactGridProps {
  readonly combinedImpact: CombinedImpact;
  readonly allActions: readonly ActionCatalogEntry[];
  readonly selectedActionIds: ReadonlySet<string>;
  readonly onToggleAction: (id: string) => void;
  readonly onSelectAll: () => void;
  readonly onDeselectAll: () => void;
  readonly onOpenExplanation: () => void;
  readonly doseRangeFormatted?: string | undefined;
}

export function ImpactGrid({
  combinedImpact,
  allActions,
  selectedActionIds,
  onToggleAction,
  onSelectAll,
  onDeselectAll,
  onOpenExplanation,
  doseRangeFormatted,
}: ImpactGridProps): React.JSX.Element {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
      <div className="md:col-span-5">
        <ImpactExposureMeter
          impact={combinedImpact}
          onOpenExplanation={onOpenExplanation}
          doseRangeFormatted={doseRangeFormatted}
        />
      </div>
      <div className="md:col-span-7 rounded-2xl border border-stone-300 dark:border-stone-800 bg-white/70 dark:bg-stone-900/70 p-5">
        <ImpactActionChecklist
          allActions={allActions}
          selectedActionIds={selectedActionIds}
          onToggleAction={onToggleAction}
          onSelectAll={onSelectAll}
          onDeselectAll={onDeselectAll}
        />
      </div>
    </div>
  );
}
