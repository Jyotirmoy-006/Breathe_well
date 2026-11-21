/**
 * @file Tabs.tsx
 * @description Accessible tablist and tab panels implementing WAI-ARIA Tabs design pattern.
 */

import type React from 'react';

import { TabButton } from './TabButton';

export interface TabItem<T extends string> {
  readonly id: T;
  readonly label: string;
  readonly count?: number;
  readonly icon?: React.ReactNode;
}

export interface TabsProps<T extends string> {
  readonly tabs: readonly TabItem<T>[];
  readonly activeTab: T;
  readonly onTabChange: (tabId: T) => void;
  readonly ariaLabel: string;
  readonly className?: string;
}

function handleTabKeyDown<T extends string>(
  event: React.KeyboardEvent,
  tabs: readonly TabItem<T>[],
  activeIndex: number,
  onTabChange: (tabId: T) => void,
): void {
  let nextIndex = -1;
  if (event.key === 'ArrowRight') {
    nextIndex = (activeIndex + 1) % tabs.length;
  } else if (event.key === 'ArrowLeft') {
    nextIndex = (activeIndex - 1 + tabs.length) % tabs.length;
  } else if (event.key === 'Home') {
    nextIndex = 0;
  } else if (event.key === 'End') {
    nextIndex = tabs.length - 1;
  }

  const nextTab = tabs[nextIndex];
  if (nextIndex >= 0 && nextTab !== undefined) {
    event.preventDefault();
    onTabChange(nextTab.id);
  }
}

/**
 * Tablist component supporting full keyboard navigation across tab controls.
 */
export function Tabs<T extends string>({
  tabs,
  activeTab,
  onTabChange,
  ariaLabel,
  className = '',
}: TabsProps<T>): React.JSX.Element {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex flex-wrap border-b border-stone-300 dark:border-stone-700 gap-1 sm:gap-2 ${className}`}
    >
      {tabs.map((tab, idx) => (
        <TabButton
          key={tab.id}
          tab={tab}
          isSelected={tab.id === activeTab}
          onSelect={() => {
            onTabChange(tab.id);
          }}
          onKeyDown={(e) => {
            handleTabKeyDown(e, tabs, idx, onTabChange);
          }}
        />
      ))}
    </div>
  );
}
