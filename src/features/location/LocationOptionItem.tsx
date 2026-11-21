/**
 * @file LocationOptionItem.tsx
 * @description Accessible option row in the geocoded location listbox.
 */

import type React from 'react';

import type { LocationItem } from './types';

export interface LocationOptionItemProps {
  readonly loc: LocationItem;
  readonly isSelected: boolean;
  readonly onSelect: () => void;
  readonly onHighlight: () => void;
}

export function LocationOptionItem({
  loc,
  isSelected,
  onSelect,
  onHighlight,
}: LocationOptionItemProps): React.JSX.Element {
  return (
    <div
      id={`location-option-${String(loc.id)}`}
      role="option"
      aria-selected={isSelected}
      tabIndex={-1}
      onMouseDown={(e) => {
        e.preventDefault();
        onSelect();
      }}
      onMouseEnter={onHighlight}
      className={`min-h-[44px] px-3.5 py-2.5 text-xs sm:text-sm cursor-pointer flex flex-col justify-center ${
        isSelected
          ? 'bg-[#1A5341]/10 text-[#1A5341] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
          : 'text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800'
      }`}
    >
      <span className="font-semibold">{loc.name}</span>
      <span className="text-[11px] text-stone-600 dark:text-stone-400">
        {[loc.admin1, loc.country].filter(Boolean).join(', ')}
      </span>
    </div>
  );
}
