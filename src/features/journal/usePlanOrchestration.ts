/**
 * @file usePlanOrchestration.ts
 * @description Hook managing progressive plan rendering: instant rule-based plan followed by async AI enrichment.
 */

'use client';

import { useCallback, useMemo, useState } from 'react';

import { generatePlan } from '@/domain/planner/engine';
import type { ActionPlan } from '@/domain/planner/types';
import type { UserProfile } from '@/domain/profile/types';
import { createPm25UgM3 } from '@/domain/types';
import type { PlanLocale } from '@/features/plan/types';

const HTTP_BAD_REQUEST = 400;
const HTTP_TOO_MANY_REQUESTS = 429;
const HTTP_SERVER_ERROR = 500;

interface PlanEnrichResult {
  readonly plan?: Partial<ActionPlan>;
  readonly meta?: { readonly mode?: string; readonly reason?: string };
}

type FetchPlanOutcome =
  | { readonly ok: true; readonly data: PlanEnrichResult }
  | { readonly ok: false; readonly error: string };

interface AiEnrichmentState {
  readonly contextKey: string;
  readonly enrichment: Partial<ActionPlan> | null;
  readonly mode: 'rule-based' | 'ai';
  readonly error: string | null;
}

async function resolveHttpErrorMessage(res: Response): Promise<string> {
  if (res.status === HTTP_TOO_MANY_REQUESTS) {
    return 'Rate limit reached (10/min). Please wait a minute and try again.';
  }
  if (res.status >= HTTP_BAD_REQUEST && res.status < HTTP_SERVER_ERROR) {
    try {
      const payload = (await res.json()) as { readonly error?: string };
      if (payload.error) return payload.error;
    } catch {
      return 'Unable to personalize plan for this input.';
    }
    return 'Unable to personalize plan for this input.';
  }
  return 'AI personalization service is temporarily unavailable.';
}

function resolveFallbackNotice(reason?: string): string {
  if (reason === 'MISSING_API_KEY') {
    return 'AI key unavailable — showing deterministic rule-based plan.';
  }
  if (reason === 'HOSTILE_INPUT_DETECTED') {
    return 'Input rejected by guardrail — showing deterministic rule-based plan.';
  }
  return 'AI personalization could not complete right now — showing rule-based plan.';
}

async function fetchPlanEnrichment(
  profile: UserProfile,
  currentPm25: number,
  locale: PlanLocale,
): Promise<FetchPlanOutcome> {
  try {
    const res = await fetch('/api/plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        profile,
        aqiSummary: { currentPm25 },
        locale,
        mode: 'enrich',
      }),
    });
    if (!res.ok) return { ok: false, error: await resolveHttpErrorMessage(res) };
    const data = (await res.json()) as PlanEnrichResult;
    return { ok: true, data };
  } catch {
    return { ok: false, error: 'Network error while reaching AI personalization.' };
  }
}

function buildAiStateFromOutcome(contextKey: string, outcome: FetchPlanOutcome): AiEnrichmentState {
  if (!outcome.ok) {
    return { contextKey, enrichment: null, mode: 'rule-based', error: outcome.error };
  }
  const isAi = outcome.data.meta?.mode === 'ai';
  return {
    contextKey,
    enrichment: outcome.data.plan ?? null,
    mode: isAi ? 'ai' : 'rule-based',
    error: isAi ? null : resolveFallbackNotice(outcome.data.meta?.reason),
  };
}

export function usePlanOrchestration(
  profile: UserProfile,
  currentPm25: number,
  locale: PlanLocale,
) {
  const [isEnriching, setIsEnriching] = useState(false);
  const [aiState, setAiState] = useState<AiEnrichmentState | null>(null);
  const contextKey = useMemo(
    () => JSON.stringify({ profile, currentPm25, locale }),
    [profile, currentPm25, locale],
  );
  const activeAiState = aiState?.contextKey === contextKey ? aiState : null;

  const basePlan = useMemo(
    () => generatePlan(profile, createPm25UgM3(currentPm25)),
    [profile, currentPm25],
  );

  const plan = useMemo(
    () => (activeAiState?.enrichment ? { ...basePlan, ...activeAiState.enrichment } : basePlan),
    [basePlan, activeAiState],
  );

  const enrichPlanWithAi = useCallback(async () => {
    if (isEnriching) return;
    setIsEnriching(true);
    const outcome = await fetchPlanEnrichment(profile, currentPm25, locale);
    setAiState(buildAiStateFromOutcome(contextKey, outcome));
    setIsEnriching(false);
  }, [profile, currentPm25, locale, contextKey, isEnriching]);

  return {
    plan,
    planMode: activeAiState?.mode ?? 'rule-based',
    isEnriching,
    enrichError: activeAiState?.error ?? null,
    enrichPlanWithAi,
  };
}
