/**
 * @file ImpactSection.tsx
 * @description Numbered section 05 Your impact presenting live simulated What-If exposure reduction.
 */

'use client';

import type React from 'react';
import { useMemo, useState } from 'react';

import type { ActionCatalogEntry } from '@/domain/catalog/types';
import { computeMicroenvironmentDoseRange } from '@/domain/exposure';
import { combineActionImpacts } from '@/domain/impact/model';
import type { UserProfile } from '@/domain/profile/types';

import { ImpactGrid } from './ImpactGrid';
import { ImpactHeader } from './ImpactHeader';
import { ModelExplanationDrawer } from './ModelExplanationDrawer';
import type { ImpactSectionProps } from './types';

function useSimulatedImpact(
  allActions: readonly ActionCatalogEntry[],
  selectedActionIds: ReadonlySet<string>,
  currentPm25?: number,
  profile?: UserProfile,
) {
  const activeActions = useMemo(
    () => allActions.filter((a) => selectedActionIds.has(a.id)),
    [allActions, selectedActionIds],
  );

  const combinedImpact = useMemo(() => combineActionImpacts(activeActions), [activeActions]);

  const doseRange = useMemo(() => {
    if (!currentPm25 || currentPm25 <= 0) return undefined;
    return computeMicroenvironmentDoseRange(
      currentPm25,
      combinedImpact.exposureReductionPct,
      profile,
    ).formatted;
  }, [currentPm25, combinedImpact.exposureReductionPct, profile]);

  return { combinedImpact, doseRange };
}

/**
 * Section 05 Your impact providing interactive personal exposure and emissions modeling.
 */
export function ImpactSection(props: ImpactSectionProps): React.JSX.Element {
  const { allActions, selectedActionIds, currentPm25, profile, className = '' } = props;
  const [isExplanationOpen, setIsExplanationOpen] = useState(false);
  const { combinedImpact, doseRange } = useSimulatedImpact(
    allActions,
    selectedActionIds,
    currentPm25,
    profile,
  );

  return (
    <section aria-labelledby="section-your-impact" className={`space-y-6 ${className}`}>
      <ImpactHeader />
      <ImpactGrid
        combinedImpact={combinedImpact}
        allActions={allActions}
        selectedActionIds={selectedActionIds}
        onToggleAction={props.onToggleAction}
        onSelectAll={props.onSelectAll}
        onDeselectAll={props.onDeselectAll}
        onOpenExplanation={() => {
          setIsExplanationOpen(true);
        }}
        doseRangeFormatted={doseRange}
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
