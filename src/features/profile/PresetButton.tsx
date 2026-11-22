/**
 * @file PresetButton.tsx
 * @description Button item for an individual lifestyle demographic preset.
 */

import type React from 'react';

import type { ProfilePreset } from '@/domain/profile/types';

export interface PresetButtonProps {
  readonly preset: ProfilePreset;
  readonly isSelected: boolean;
  readonly icon: React.ReactNode;
  readonly onSelect: () => void;
}

export function PresetButton({
  preset,
  isSelected,
  icon,
  onSelect,
}: PresetButtonProps): React.JSX.Element {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`min-h-[44px] p-2.5 text-left rounded-xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        isSelected
          ? 'border-primary bg-primary/10 text-stone-900 dark:text-stone-100 shadow-xs'
          : 'border-stone-300 bg-white/70 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900/70 dark:hover:bg-stone-800'
      }`}
    >
      <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm">
        <span aria-hidden="true">{icon}</span>
        <span>{preset.name}</span>
      </div>
      <p className="mt-1 text-[11px] text-stone-600 dark:text-stone-400 line-clamp-2">
        {preset.description}
      </p>
    </button>
  );
}
