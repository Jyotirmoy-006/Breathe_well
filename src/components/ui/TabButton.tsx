/**
 * @file TabButton.tsx
 * @description Accessible tab button with keyboard handler and WAI-ARIA tab semantics.
 */

import type React from 'react';

import type { TabItem } from './Tabs';

export interface TabButtonProps<T extends string> {
  readonly tab: TabItem<T>;
  readonly isSelected: boolean;
  readonly onSelect: () => void;
  readonly onKeyDown: (e: React.KeyboardEvent) => void;
}

export function TabButton<T extends string>({
  tab,
  isSelected,
  onSelect,
  onKeyDown,
}: TabButtonProps<T>): React.JSX.Element {
  return (
    <button
      id={`tab-${tab.id}`}
      type="button"
      role="tab"
      aria-selected={isSelected}
      aria-controls={`tabpanel-${tab.id}`}
      tabIndex={isSelected ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      className={`min-h-[44px] px-3 sm:px-4 py-2 border-b-2 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5341] dark:focus-visible:ring-[#2DD4BF] ${
        isSelected
          ? 'border-[#1A5341] text-[#1A5341] dark:border-[#2DD4BF] dark:text-[#2DD4BF]'
          : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
      }`}
    >
      {tab.icon && <span aria-hidden="true">{tab.icon}</span>}
      <span>{tab.label}</span>
      {tab.count !== undefined && (
        <span className="rounded-full bg-stone-200 px-1.5 py-0.5 text-[10px] text-stone-700 dark:bg-stone-700 dark:text-stone-300">
          {tab.count}
        </span>
      )}
    </button>
  );
}
