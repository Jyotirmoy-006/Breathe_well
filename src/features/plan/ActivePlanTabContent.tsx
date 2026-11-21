/**
 * @file ActivePlanTabContent.tsx
 * @description Renders the appropriate tab panel content based on the active tab ID.
 */

import type React from 'react';

import { CommunityTab } from './CommunityTab';
import { HomeAirTab } from './HomeAirTab';
import { RoutineTab } from './RoutineTab';
import { SwapsTab } from './SwapsTab';
import type { PlanSectionProps, PlanTabId } from './types';

export interface ActivePlanTabContentProps {
  readonly activeTab: PlanTabId;
  readonly props: PlanSectionProps;
}

function renderCatalogTab(activeTab: PlanTabId, props: PlanSectionProps): React.JSX.Element | null {
  const { plan, selectedActionIds, onToggleAction, activeLocale } = props;
  if (activeTab === 'home') {
    return (
      <HomeAirTab
        group={plan.homeAir}
        selectedActionIds={selectedActionIds}
        onToggleAction={onToggleAction}
        locale={activeLocale}
      />
    );
  }
  if (activeTab === 'swaps') {
    return (
      <SwapsTab
        group={plan.swaps}
        selectedActionIds={selectedActionIds}
        onToggleAction={onToggleAction}
        locale={activeLocale}
      />
    );
  }
  if (activeTab === 'community') {
    return (
      <CommunityTab
        group={plan.community}
        selectedActionIds={selectedActionIds}
        onToggleAction={onToggleAction}
        locale={activeLocale}
      />
    );
  }
  return null;
}

export function ActivePlanTabContent({
  activeTab,
  props,
}: ActivePlanTabContentProps): React.JSX.Element {
  const catalogTab = renderCatalogTab(activeTab, props);
  if (catalogTab) return catalogTab;

  return (
    <RoutineTab
      timeBlocks={props.plan.routine.timeBlocks}
      selectedActionIds={props.selectedActionIds}
      onToggleAction={props.onToggleAction}
      locale={props.activeLocale}
    />
  );
}
