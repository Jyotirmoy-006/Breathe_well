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

  it('normalizes LiveAirQualitySummary fields (pm25, pm10, no2, cpcbSubIndex) from /api/air-quality', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          live: {
            pm25: 215,
            pm10: 320,
            no2: 52,
            cpcbSubIndex: 372,
            cpcbCategory: 'Very Poor',
            whoMultiple: 14.3,
            recordedAtIso: '2026-01-15T10:00:00.000Z',
          },
          hourly: [],
          weatherExplainer: null,
        }),
    });

    const { result } = renderHook(() => useAirQualityData(DEFAULT_LOCATION));

    await waitFor(() => {
      expect(result.current.isFallback).toBe(false);
      expect(result.current.liveMetrics.currentPm25).toBe(215);
      expect(result.current.liveMetrics.currentPm10).toBe(320);
      expect(result.current.liveMetrics.currentNo2).toBe(52);
      expect(result.current.liveMetrics.aqi).toBe(372);
    });
  });
});
