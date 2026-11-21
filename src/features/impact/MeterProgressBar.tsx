/**
 * @file MeterProgressBar.tsx
 * @description Visual progress bar reflecting percentage reduction up to physical ceiling.
 */

import type React from 'react';

export interface MeterProgressBarProps {
  readonly progressRatio: number;
}

export function MeterProgressBar({ progressRatio }: MeterProgressBarProps): React.JSX.Element {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[11px] text-stone-600 dark:text-stone-400">
        <span>0% baseline</span>
        <span>85% physical ceiling</span>
      </div>
      <div className="h-3 w-full rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-emerald-600 to-[#1A5341] dark:from-teal-400 dark:to-emerald-500 transition-all duration-500 ease-out rounded-full"
          style={{ width: `${String(progressRatio)}%` }}
        />
      </div>
    </div>
  );
}
