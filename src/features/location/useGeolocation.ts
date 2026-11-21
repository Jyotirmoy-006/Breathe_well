/**
 * @file useGeolocation.ts
 * @description Hook managing browser geolocation querying, coordinate rounding, and error states.
 */

'use client';

import { useState } from 'react';

import type { LocationItem } from './types';

const GEO_TIMEOUT_MS = 8000;
const PRIVACY_DECIMALS_FACTOR = 100;
const HASH_SCALE = 1000;

function roundToTwoDecimals(val: number): number {
  return Math.round(val * PRIVACY_DECIMALS_FACTOR) / PRIVACY_DECIMALS_FACTOR;
}

export function useGeolocation(onLocationDetected: (loc: LocationItem) => void) {
  const [isLocating, setIsLocating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleGetLocation = (): void => {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      setStatusMessage('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setStatusMessage(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        const lat = roundToTwoDecimals(pos.coords.latitude);
        const lon = roundToTwoDecimals(pos.coords.longitude);
        onLocationDetected({
          id: Math.floor(lat * HASH_SCALE + lon),
          name: `My Location (${String(lat)}°, ${String(lon)}°)`,
          latitude: lat,
          longitude: lon,
          admin1: 'Nearby',
          country: 'India',
        });
      },
      (err) => {
        setIsLocating(false);
        setStatusMessage(err.message || 'Unable to retrieve your location.');
      },
      { timeout: GEO_TIMEOUT_MS, enableHighAccuracy: false },
    );
  };

  return { isLocating, statusMessage, handleGetLocation };
}
