/**
 * @file journalState.test.ts
 * @description Unit tests for useJournalState hook and journalBaseline data generators.
 */

import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  BASELINE_LIVE_METRICS,
  computeBaselineWindows,
  generateBaselineHourly,
} from '@/features/journal/journalBaseline';
import { useJournalState } from '@/features/journal/useJournalState';

describe('journalBaseline', () => {
  it('generates 48 hours of timeline data with diurnal smog profile', () => {
    const hourly = generateBaselineHourly();
    expect(hourly).toHaveLength(48);

    const firstHour = hourly[0]!;
    expect(firstHour).toHaveProperty('hourIso');
    expect(firstHour).toHaveProperty('pm25');
    expect(firstHour).toHaveProperty('cpcbCategory');

    const windows = computeBaselineWindows(hourly);
    expect(windows.bestWindow).toBeDefined();
    expect(windows.avoidWindow).toBeDefined();
  });
});

describe('useJournalState', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
    globalThis.fetch = vi.fn().mockImplementation(() => new Promise(() => {}));
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('initializes with baseline metrics, presets, and actions', () => {
    const { result } = renderHook(() => useJournalState());

    expect(result.current.location.name).toContain('Delhi');
    expect(result.current.liveMetrics.cpcbCategory).toBe(BASELINE_LIVE_METRICS.cpcbCategory);
    expect(result.current.hourly).toHaveLength(48);
    expect(result.current.selectedActionIds.size).toBeGreaterThan(0);
  });

  it('toggles actions on and off, and supports selectAll / deselectAll', () => {
    const { result } = renderHook(() => useJournalState());
    const firstActionId = result.current.allActions[0]!.id;

    // Toggle off
    act(() => {
      result.current.toggleAction(firstActionId);
    });
    expect(result.current.selectedActionIds.has(firstActionId)).toBe(false);

    // Toggle on
    act(() => {
      result.current.toggleAction(firstActionId);
    });
    expect(result.current.selectedActionIds.has(firstActionId)).toBe(true);

    // Deselect all
    act(() => {
      result.current.deselectAllActions();
    });
    expect(result.current.selectedActionIds.size).toBe(0);

    // Select all
    act(() => {
      result.current.selectAllActions();
    });
    expect(result.current.selectedActionIds.size).toBe(result.current.allActions.length);
  });

  it('updates state when changing location, scrubberIndex, and locale', async () => {
    const mockApiResponse = {
      live: {
        ...BASELINE_LIVE_METRICS,
        currentPm25: 140,
        cpcbCategory: 'Poor' as const,
      },
      hourly: generateBaselineHourly(),
      weatherExplainer: null,
    };

    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(mockApiResponse), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const { result } = renderHook(() => useJournalState());

    act(() => {
      result.current.setScrubberIndex(5);
      result.current.setLocale('hi');
      result.current.setLocation({
        id: 1264733,
        name: 'Lucknow',
        latitude: 26.84,
        longitude: 80.94,
        country: 'India',
      });
    });

    expect(result.current.scrubberIndex).toBe(5);
    expect(result.current.locale).toBe('hi');

    await waitFor(() => {
      expect(result.current.liveMetrics.currentPm25).toBe(140);
    });
  });

  it('supports asynchronous non-blocking AI enrichment via enrichPlanWithAi', async () => {
    const mockPlanResponse = {
      plan: {
        aiNarrative: 'Personalized AI plan for cold winter morning.',
        routine: { timeBlocks: [], totalActions: 0 },
        homeAir: { actions: [] },
        swaps: { actions: [] },
        community: { actions: [] },
      },
      meta: { mode: 'ai' },
    };

    globalThis.fetch = vi.fn().mockImplementation((url: string) => {
      if (url.includes('air-quality')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              live: BASELINE_LIVE_METRICS,
              hourly: generateBaselineHourly(),
              weatherExplainer: null,
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          ),
        );
      }
      return Promise.resolve(
        new Response(JSON.stringify(mockPlanResponse), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      );
    });

    const { result } = renderHook(() => useJournalState());
    expect(result.current.planMode).toBe('rule-based');
    expect(result.current.isEnriching).toBe(false);

    await act(async () => {
      await result.current.enrichPlanWithAi();
    });

    expect(result.current.planMode).toBe('ai');
    expect(result.current.isEnriching).toBe(false);
    expect(result.current.enrichError).toBeNull();
  });

  it('exposes enrichError when /api/plan returns HTTP 429 or 400', async () => {
    globalThis.fetch = vi.fn().mockImplementation((url: string) => {
      if (url.includes('air-quality')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              live: { pm25: 190, pm10: 280, no2: 45, cpcbSubIndex: 353, cpcbCategory: 'Very Poor' },
              hourly: generateBaselineHourly(),
              weatherExplainer: null,
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          ),
        );
      }
      return Promise.resolve(
        new Response(JSON.stringify({ error: 'Rate limit exceeded.' }), {
          status: 429,
          headers: { 'Content-Type': 'application/json' },
        }),
      );
    });

    const { result } = renderHook(() => useJournalState());
    await waitFor(() => {
      expect(result.current.liveMetrics.currentPm25).toBe(190);
    });

    await act(async () => {
      await result.current.enrichPlanWithAi();
    });

    expect(result.current.planMode).toBe('rule-based');
    expect(result.current.enrichError).toMatch(/Rate limit reached/i);
  });

  it('handles 400 validation, 500, network failure, and rule-based fallback reasons cleanly', async () => {
    const airQualityResp = () =>
      new Response(JSON.stringify({ live: { pm25: 190 }, hourly: generateBaselineHourly() }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });

    let callIndex = 0;
    const responses = [
      () => new Response(JSON.stringify({ error: 'Invalid schema' }), { status: 400 }),
      () => new Response('bad-json', { status: 400 }),
      () => new Response('Server error', { status: 500 }),
      () => Promise.reject(new Error('offline')),
      () =>
        new Response(
          JSON.stringify({ plan: {}, meta: { mode: 'rule-based', reason: 'MISSING_API_KEY' } }),
          {
            status: 200,
          },
        ),
      () =>
        new Response(
          JSON.stringify({
            plan: {},
            meta: { mode: 'rule-based', reason: 'HOSTILE_INPUT_DETECTED' },
          }),
          { status: 200 },
        ),
      () =>
        new Response(
          JSON.stringify({ plan: {}, meta: { mode: 'rule-based', reason: 'TIMEOUT' } }),
          {
            status: 200,
          },
        ),
    ];

    globalThis.fetch = vi.fn().mockImplementation((url: string) => {
      if (url.includes('air-quality')) return Promise.resolve(airQualityResp());
      const factory = responses[callIndex++]!;
      return Promise.resolve(factory());
    });

    const { result } = renderHook(() => useJournalState());
    await waitFor(() => {
      expect(result.current.liveMetrics.currentPm25).toBe(190);
    });

    const expectedPatterns = [
      /Invalid schema/i,
      /Unable to personalize plan/i,
      /temporarily unavailable/i,
      /Network error/i,
      /AI key unavailable/i,
      /Input rejected by guardrail/i,
      /could not complete right now/i,
    ];

    for (const pattern of expectedPatterns) {
      await act(async () => {
        await result.current.enrichPlanWithAi();
      });
      expect(result.current.enrichError).toMatch(pattern);
    }
  });
});
