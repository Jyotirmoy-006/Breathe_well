/**
 * @file LocationCombobox.tsx
 * @description Accessible combobox for searching and selecting cities and localities.
 */

'use client';

import type React from 'react';

import { GeolocationButton } from './GeolocationButton';
import { LocationComboboxInput } from './LocationComboboxInput';
import { LocationSuggestionsList } from './LocationSuggestionsList';
import type { LocationComboboxProps } from './types';
import { useComboboxNavigation } from './useComboboxNavigation';

/**
 * Search combobox allowing keyboard-driven location exploration.
 */
export function LocationCombobox({
  selectedLocation,
  onSelectLocation,
  className = '',
}: LocationComboboxProps): React.JSX.Element {
  const { query, results, isLoading, isOpen, highlightedIndex, containerRef, handlers } =
    useComboboxNavigation({ onSelectLocation });

  return (
    <div ref={containerRef} className={`relative flex items-center gap-2 ${className}`}>
      <div className="relative flex-1">
        <LocationComboboxInput
          query={query}
          selectedName={selectedLocation.name}
          isOpen={isOpen}
          hasResults={results.length > 0}
          isLoading={isLoading}
          onChange={handlers.onChange}
          onFocus={handlers.onFocus}
          onBlur={handlers.onBlur}
          onKeyDown={handlers.onKeyDown}
        />
        {isOpen && results.length > 0 && (
          <LocationSuggestionsList
            results={results}
            highlightedIndex={highlightedIndex}
            onSelect={handlers.onSelect}
            onHighlight={handlers.onHighlight}
          />
        )}
      </div>
      <GeolocationButton onLocationDetected={onSelectLocation} />
    </div>
  );
}
