/**
 * @file ActivePlanTabPanel.tsx
 * @description Accessible tabpanel container rendering the active plan category content.
 */

import type React from 'react';

import { ActivePlanTabContent } from './ActivePlanTabContent';
import type { PlanSectionProps, PlanTabId } from './types';

export interface ActivePlanTabPanelProps {
  readonly activeTab: PlanTabId;
  readonly props: PlanSectionProps;
}

export function ActivePlanTabPanel({
  activeTab,
  props,
}: ActivePlanTabPanelProps): React.JSX.Element {
  return (
    <div
      role="tabpanel"
      id={`tabpanel-${activeTab}`}
      aria-labelledby={`tab-${activeTab}`}
      tabIndex={0}
      lang={props.activeLocale}
    >
      <ActivePlanTabContent activeTab={activeTab} props={props} />
    </div>
  );
}
