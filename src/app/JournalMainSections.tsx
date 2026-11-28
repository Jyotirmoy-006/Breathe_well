/**
 * @file JournalMainSections.tsx
 * @description Main content section list orchestrating Sections 01 through 05 and printable sheet.
 */

'use client';

import dynamic from 'next/dynamic';
import type React from 'react';

import type { AqiCategory } from '@/domain/aqi/constants';
import type { useJournalState } from '@/features/journal/useJournalState';

import { MainAtmosphereSections } from './MainAtmosphereSections';

const PlanSection = dynamic(() => import('@/features/plan').then((mod) => mod.PlanSection), {
  loading: () => null,
});

const ImpactSection = dynamic(() => import('@/features/impact').then((mod) => mod.ImpactSection), {
  loading: () => null,
});

const PrintFamilyPlan = dynamic(
  () => import('@/features/print').then((mod) => mod.PrintFamilyPlan),
  { loading: () => null },
);

export interface JournalMainSectionsProps {
  readonly state: ReturnType<typeof useJournalState>;
}

interface PrintPlanWrapperProps {
  locationName: string;
  aqi: number;
  cpcbCategory: AqiCategory;
  pm25: number;
  recordedAtIso: string;
}

function formatRecordedDate(recordedAtIso: string): string {
  const hasExplicitOffset = /(?:Z|[+-]\d{2}:\d{2})$/i.test(recordedAtIso);
  const normalized =
    /^\d{4}-\d{2}-\d{2}/.test(recordedAtIso) && !hasExplicitOffset
      ? `${recordedAtIso}Z`
      : recordedAtIso;
  return new Date(normalized).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function PrintPlanWrapper({
  locationName,
  aqi,
  cpcbCategory,
  pm25,
  recordedAtIso,
}: PrintPlanWrapperProps): React.JSX.Element {
  return (
    <PrintFamilyPlan
      data={{
        locationName,
        aqi,
        cpcbCategory,
        pm25,
        generatedDate: formatRecordedDate(recordedAtIso),
      }}
    />
  );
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
        planMode={state.planMode}
        isEnriching={state.isEnriching}
        enrichError={state.enrichError}
        onRegenerateAi={() => {
          void state.enrichPlanWithAi();
        }}
      />
      <ImpactSection
        allActions={state.allActions}
        selectedActionIds={state.selectedActionIds}
        onToggleAction={state.toggleAction}
        onSelectAll={state.selectAllActions}
        onDeselectAll={state.deselectAllActions}
        currentPm25={state.liveMetrics.currentPm25}
        profile={state.profile}
      />
      <PrintPlanWrapper
        locationName={state.location.name}
        aqi={state.liveMetrics.aqi}
        cpcbCategory={state.liveMetrics.cpcbCategory}
        pm25={state.liveMetrics.currentPm25}
        recordedAtIso={state.liveMetrics.recordedAtIso}
      />
    </main>
  );
}
