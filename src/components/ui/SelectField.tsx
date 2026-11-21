/**
 * @file SelectField.tsx
 * @description Accessible generic typed select input eliminating `as` casts on user selection.
 */

import type React from 'react';

export interface SelectOption<T extends string | number> {
  readonly value: T;
  readonly label: string;
}

export interface SelectFieldProps<T extends string | number> {
  readonly id: string;
  readonly label: string;
  readonly value: T;
  readonly options: readonly SelectOption<T>[];
  readonly onChange: (val: T) => void;
  readonly className?: string | undefined;
}

/**
 * Generic typed select input that maps selected string values back to their exact union types.
 */
export function SelectField<T extends string | number>(
  props: SelectFieldProps<T>,
): React.JSX.Element {
  const { id, label, value, options, onChange, className = '' } = props;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => {
          const selected = options.find((opt) => String(opt.value) === e.target.value);
          if (selected) {
            onChange(selected.value);
          }
        }}
        className="w-full min-h-[44px] rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs sm:text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
