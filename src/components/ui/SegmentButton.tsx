/**
 * @file SegmentButton.tsx
 * @description Accessible radio button item for SegmentedControl.
 */

import type React from 'react';

import type { SegmentOption } from './SegmentedControl';

export interface SegmentButtonProps<T extends string> {
  readonly option: SegmentOption<T>;
  readonly isSelected: boolean;
  readonly onSelect: () => void;
}

export function SegmentButton<T extends string>({
  option,
  isSelected,
  onSelect,
}: SegmentButtonProps<T>): React.JSX.Element {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={isSelected}
      onClick={onSelect}
      className={`min-h-[44px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5341] dark:focus-visible:ring-[#2DD4BF] ${
        isSelected
          ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-100'
          : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
      }`}
    >
      <span>{option.label}</span>
      {option.badge && (
        <span className="ml-1.5 rounded-full bg-stone-200 px-1.5 py-0.5 text-[10px] text-stone-700 dark:bg-stone-700 dark:text-stone-300">
          {option.badge}
        </span>
      )}
    </button>
  );
}
