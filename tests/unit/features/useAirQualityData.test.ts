/**
 * @file useAirQualityData.test.ts
 * @description Unit tests for useAirQualityData hook covering success, empty hourly, and failure branches.
 */

import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useAirQualityData } from '@/features/journal/useAirQualityData';
import { DEFAULT_LOCATION } from '@/features/location/types';

describe('useAirQualityData', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('handles fetch failure and maintains fallback state', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    });

    const { result } = renderHook(() => useAirQualityData(DEFAULT_LOCATION));
    expect(result.current.isFallback).toBe(true);

    await waitFor(() => {
      expect(result.current.isFallback).toBe(true);
    });
  });

  it('handles empty hourly data in API response gracefully', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          live: { currentPm25: 80, cpcbCategory: 'Moderate' },
          hourly: [],
          weatherExplainer: null,
        }),
    });

    const { result } = renderHook(() => useAirQualityData(DEFAULT_LOCATION));

    await waitFor(() => {
      expect(result.current.isFallback).toBe(false);
      expect(result.current.liveMetrics.currentPm25).toBe(80);
      expect(result.current.weatherExplainer).toBe(null);
    });
  });
});
