/**
 * @file ImpactSection.tsx
 * @description Numbered section 05 Your impact presenting live simulated What-If exposure reduction.
 */

'use client';

import type React from 'react';
import { useMemo, useState } from 'react';

import { combineActionImpacts } from '../../domain/impact/model';

import { ImpactGrid } from './ImpactGrid';
import { ImpactHeader } from './ImpactHeader';
import { ModelExplanationDrawer } from './ModelExplanationDrawer';
import type { ImpactSectionProps } from './types';

/**
 * Section 05 Your impact providing interactive personal exposure and emissions modeling.
 */
export function ImpactSection({
  allActions,
  selectedActionIds,
  onToggleAction,
  onSelectAll,
  onDeselectAll,
  className = '',
}: ImpactSectionProps): React.JSX.Element {
  const [isExplanationOpen, setIsExplanationOpen] = useState(false);

  const activeActions = useMemo(
    () => allActions.filter((a) => selectedActionIds.has(a.id)),
    [allActions, selectedActionIds],
  );

  const combinedImpact = useMemo(() => combineActionImpacts(activeActions), [activeActions]);

  return (
    <section aria-labelledby="section-your-impact" className={`space-y-6 ${className}`}>
      <ImpactHeader />
      <ImpactGrid
        combinedImpact={combinedImpact}
        allActions={allActions}
        selectedActionIds={selectedActionIds}
        onToggleAction={onToggleAction}
        onSelectAll={onSelectAll}
        onDeselectAll={onDeselectAll}
        onOpenExplanation={() => {
          setIsExplanationOpen(true);
        }}
      />
      <ModelExplanationDrawer
        isOpen={isExplanationOpen}
        onClose={() => {
          setIsExplanationOpen(false);
        }}
      />
    </section>
  );
}
