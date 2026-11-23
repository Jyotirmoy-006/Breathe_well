/**
 * @file LocationComboboxInput.tsx
 * @description Accessible text input field for the location search combobox.
 */

import type React from 'react';

import { KeyboardShortcutHint } from '@/components/ui';

export interface LocationComboboxInputProps {
  readonly query: string;
  readonly selectedName: string;
  readonly isOpen: boolean;
  readonly hasResults: boolean;
  readonly isLoading: boolean;
  readonly onChange: (val: string) => void;
  readonly onFocus: () => void;
  readonly onBlur: (e: React.FocusEvent) => void;
  readonly onKeyDown: (e: React.KeyboardEvent) => void;
}

export function LocationComboboxInput({
  query,
  selectedName,
  isOpen,
  hasResults,
  isLoading,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
}: LocationComboboxInputProps): React.JSX.Element {
  return (
    <>
      <input
        id="location-search-input"
        type="text"
        role="combobox"
        aria-expanded={isOpen && hasResults}
        aria-controls="location-results-list"
        aria-autocomplete="list"
        value={query}
        onChange={(e) => {
          onChange(e.target.value);
        }}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        placeholder={`Search city or locality (current: ${selectedName})`}
        className="w-full min-h-[44px] rounded-lg border border-stone-300 bg-white px-3.5 pr-14 text-sm text-stone-900 placeholder:text-stone-500 shadow-xs transition-colors caret-primary focus:border-primary focus:bg-white focus:text-stone-900 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-400 dark:focus:bg-stone-900 dark:focus:text-stone-100"
      />
      <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none flex items-center gap-1">
        {isLoading ? (
          <span className="text-xs text-stone-400 animate-spin">⏳</span>
        ) : (
          <KeyboardShortcutHint shortcut="/" />
        )}
      </div>
    </>
  );
}
