/**
 * @file ToggleField.tsx
 * @description Accessible checkbox toggle row with min-h 44px tap target.
 */

import type React from 'react';

export interface ToggleFieldProps {
  readonly id: string;
  readonly label: string;
  readonly checked: boolean;
  readonly onToggle: (checked: boolean) => void;
  readonly className?: string | undefined;
}

/**
 * Accessible toggle control with touch-friendly dimensions.
 */
export function ToggleField(props: ToggleFieldProps): React.JSX.Element {
  const { id, label, checked, onToggle, className = '' } = props;

  return (
    <label
      htmlFor={id}
      className={`min-h-[44px] flex items-center justify-between gap-3 p-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-stone-900/60 cursor-pointer ${className}`}
    >
      <span className="text-xs sm:text-sm font-medium">{label}</span>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => {
          onToggle(e.target.checked);
        }}
        className="h-5 w-5 rounded border-stone-300 text-[#1A5341] accent-[#1A5341] dark:accent-[#2DD4BF]"
      />
    </label>
  );
}
