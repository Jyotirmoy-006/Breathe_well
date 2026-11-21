/**
 * @file LocationSuggestionsList.tsx
 * @description Accessible listbox popup displaying matching geocoded cities and localities.
 */

import type React from 'react';

import { LocationOptionItem } from './LocationOptionItem';
import type { LocationItem } from './types';

export interface LocationSuggestionsListProps {
  readonly results: readonly LocationItem[];
  readonly highlightedIndex: number;
  readonly onSelect: (loc: LocationItem) => void;
  readonly onHighlight: (idx: number) => void;
}

export function LocationSuggestionsList({
  results,
  highlightedIndex,
  onSelect,
  onHighlight,
}: LocationSuggestionsListProps): React.JSX.Element {
  return (
    <div
      id="location-results-list"
      role="listbox"
      aria-label="Location suggestions"
      className="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-y-auto rounded-lg border border-stone-300 bg-white shadow-xl dark:border-stone-700 dark:bg-stone-900"
    >
      {results.map((loc, idx) => (
        <LocationOptionItem
          key={loc.id}
          loc={loc}
          isSelected={idx === highlightedIndex}
          onSelect={() => {
            onSelect(loc);
          }}
          onHighlight={() => {
            onHighlight(idx);
          }}
        />
      ))}
    </div>
  );
}
