/**
 * @file SegmentedControl.tsx
 * @description Accessible segmented chip selector with ARIA radiogroup semantics.
 */

import type React from 'react';

import { SegmentButton } from './SegmentButton';

export interface SegmentOption<T extends string> {
  readonly value: T;
  readonly label: string;
  readonly badge?: string;
}

export interface SegmentedControlProps<T extends string> {
  readonly name: string;
  readonly options: readonly SegmentOption<T>[];
  readonly value: T;
  readonly onChange: (value: T) => void;
  readonly className?: string;
}

/**
 * Accessible segmented control rendered with radiogroup semantics.
 */
export function SegmentedControl<T extends string>({
  name,
  options,
  value,
  onChange,
  className = '',
}: SegmentedControlProps<T>): React.JSX.Element {
  return (
    <div
      role="radiogroup"
      aria-label={name}
      className={`inline-flex flex-wrap gap-1 rounded-xl border border-stone-300 bg-stone-100 p-1 dark:border-stone-700 dark:bg-stone-900 ${className}`}
    >
      {options.map((option) => (
        <SegmentButton
          key={option.value}
          option={option}
          isSelected={option.value === value}
          onSelect={() => {
            onChange(option.value);
          }}
        />
      ))}
    </div>
  );
}
