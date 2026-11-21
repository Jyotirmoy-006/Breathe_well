/**
 * @file JournalMainSections.tsx
 * @description Main content section list orchestrating Sections 01 through 05 and printable sheet.
 */

'use client';

import type React from 'react';

import { ImpactSection } from '../features/impact';
import type { useJournalState } from '../features/journal/useJournalState';
import { PlanSection } from '../features/plan';
import { PrintFamilyPlan } from '../features/print';

import { MainAtmosphereSections } from './MainAtmosphereSections';

export interface JournalMainSectionsProps {
  readonly state: ReturnType<typeof useJournalState>;
}

export function JournalMainSections({ state }: JournalMainSectionsProps): React.JSX.Element {
  return (
    <main id="main-content" className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 space-y-12">
      <MainAtmosphereSections state={state} />
      <PlanSection
        plan={state.plan}
        activeLocale={state.locale}
        onLocaleChange={state.setLocale}
        selectedActionIds={state.selectedActionIds}
        onToggleAction={state.toggleAction}
      />
      <ImpactSection
        allActions={state.allActions}
        selectedActionIds={state.selectedActionIds}
        onToggleAction={state.toggleAction}
        onSelectAll={state.selectAllActions}
        onDeselectAll={state.deselectAllActions}
      />
      <PrintFamilyPlan
        data={{
          locationName: state.location.name,
          aqi: state.liveMetrics.aqi,
          cpcbCategory: state.liveMetrics.cpcbCategory,
          pm25: state.liveMetrics.currentPm25,
          generatedDate: new Date().toLocaleDateString([], {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
        }}
      />
    </main>
  );
}
