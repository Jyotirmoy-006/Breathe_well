/**
 * @file GeolocationButton.tsx
 * @description Privacy-conscious browser geolocation trigger rounding coordinates to 2 decimals.
 */

'use client';

import type React from 'react';

import { MapPinIcon } from '@/components/ui';

import type { LocationItem } from './types';
import { useGeolocation } from './useGeolocation';

export interface GeolocationButtonProps {
  readonly onLocationDetected: (loc: LocationItem) => void;
  readonly className?: string;
}

/**
 * Trigger for browser geolocation with automatic 2-decimal privacy truncation.
 */
export function GeolocationButton({
  onLocationDetected,
  className = '',
}: GeolocationButtonProps): React.JSX.Element {
  const { isLocating, statusMessage, handleGetLocation } = useGeolocation(onLocationDetected);

  return (
    <div className="flex items-center">
      <button
        type="button"
        onClick={handleGetLocation}
        disabled={isLocating}
        aria-label="Use my current location"
        className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-stone-100 px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-200 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700 cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0 ${className}`}
      >
        <span aria-hidden="true">
          <MapPinIcon />
        </span>
        <span className="hidden sm:inline">{isLocating ? 'Locating...' : 'Use my location'}</span>
      </button>
      {statusMessage && (
        <span role="status" className="sr-only">
          {statusMessage}
        </span>
      )}
    </div>
  );
}
