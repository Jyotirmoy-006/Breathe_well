/**
 * @file PlanSection.tsx
 * @description Numbered section 04 Your plan orchestrating 4-tab actionable lifestyle guidance.
 */

'use client';

import dynamic from 'next/dynamic';
import type React from 'react';
import { useState } from 'react';

import { Tabs } from '@/components/ui/Tabs';
import type { TabItem } from '@/components/ui/Tabs';

import { ActivePlanTabPanel } from './ActivePlanTabPanel';
import { MedicalCautionBanner } from './MedicalCautionBanner';
import { PlanAiInsightsBanner } from './PlanAiInsightsBanner';
import { PlanHeader } from './PlanHeader';
import { PLAN_TRANSLATIONS } from './translations';
import type { PlanSectionProps, PlanTabId } from './types';

const PlanFollowUpChat = dynamic(
  () => import('@/features/chat').then((mod) => mod.PlanFollowUpChat),
  { loading: () => null },
);

function createPlanTabs(
  strings: (typeof PLAN_TRANSLATIONS)[keyof typeof PLAN_TRANSLATIONS],
  plan: PlanSectionProps['plan'],
): readonly TabItem<PlanTabId>[] {
  return [
    { id: 'routine', label: strings.tabs.routine, count: plan.routine.totalActions },
    { id: 'home', label: strings.tabs.home, count: plan.homeAir.actions.length },
    { id: 'swaps', label: strings.tabs.swaps, count: plan.swaps.actions.length },
    { id: 'community', label: strings.tabs.community, count: plan.community.actions.length },
  ];
}

/**
 * Section 04 Your plan rendering interactive schedule, domestic air hacks, swaps, and community steps.
 */
export function PlanSection(props: PlanSectionProps): React.JSX.Element {
  const { plan, activeLocale, onLocaleChange, className = '' } = props;
  const [activeTab, setActiveTab] = useState<PlanTabId>('routine');
  const strings = PLAN_TRANSLATIONS[activeLocale];
  const isSevere = plan.aqiCategory === 'Severe' || plan.aqiCategory === 'Very Poor';
  const tabs = createPlanTabs(strings, plan);

  return (
    <section
      aria-labelledby="section-your-plan"
      lang={activeLocale}
      className={`space-y-5 ${className}`}
    >
      <PlanHeader
        title={strings.title}
        activeLocale={activeLocale}
        onLocaleChange={onLocaleChange}
        planMode={props.planMode}
        isEnriching={props.isEnriching}
        onRegenerateAi={props.onRegenerateAi}
      />
      {isSevere && <MedicalCautionBanner locale={activeLocale} />}
      <PlanAiInsightsBanner plan={plan} enrichError={props.enrichError} locale={activeLocale} />
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        ariaLabel="Action Plan Categories"
      />
      <ActivePlanTabPanel activeTab={activeTab} props={props} />
      <PlanFollowUpChat
        plan={plan}
        aqiSummary={{ currentPm25: plan.currentPm25, category: plan.aqiCategory }}
        locale={activeLocale}
      />
    </section>
  );
}
