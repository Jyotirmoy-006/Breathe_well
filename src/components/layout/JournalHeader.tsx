/**
 * @file JournalHeader.tsx
 * @description Accessible header containing branding, location search, theme toggle, and shortcuts.
 */

'use client';

import type React from 'react';

import { LocationCombobox } from '../../features/location';
import type { LocationItem } from '../../features/location';

import { HeaderControls } from './HeaderControls';
import { HeaderMasthead } from './HeaderMasthead';

interface JournalHeaderProps {
  readonly selectedLocation: LocationItem;
  readonly onSelectLocation: (loc: LocationItem) => void;
  readonly className?: string | undefined;
}

/**
 * Editorial journal masthead providing quick search and theme controls.
 */
export function JournalHeader({
  selectedLocation,
  onSelectLocation,
  className = '',
}: JournalHeaderProps): React.JSX.Element {
  return (
    <header
      className={`border-b border-stone-300 dark:border-stone-800 bg-[#FAF6EE]/80 dark:bg-[#1A1D23]/80 backdrop-blur-md sticky top-0 z-30 ${className}`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <HeaderMasthead />
        <div className="w-full sm:w-auto flex-1 max-w-sm">
          <LocationCombobox
            selectedLocation={selectedLocation}
            onSelectLocation={onSelectLocation}
          />
        </div>
        <HeaderControls />
      </div>
    </header>
  );
}
