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

interface PlanEnrichResult {
  readonly plan?: Partial<ActionPlan>;
  readonly meta?: { mode?: string };
}

async function fetchPlanEnrichment(
  profile: UserProfile,
  currentPm25: number,
  locale: PlanLocale,
): Promise<PlanEnrichResult | null> {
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
    if (!res.ok) return null;
    return (await res.json()) as PlanEnrichResult;
  } catch {
    return null;
  }
}

export function usePlanOrchestration(
  profile: UserProfile,
  currentPm25: number,
  locale: PlanLocale,
) {
  const [planMode, setPlanMode] = useState<'rule-based' | 'ai'>('rule-based');
  const [isEnriching, setIsEnriching] = useState(false);
  const [aiEnrichment, setAiEnrichment] = useState<Partial<ActionPlan> | null>(null);

  const basePlan = useMemo(
    () => generatePlan(profile, createPm25UgM3(currentPm25)),
    [profile, currentPm25],
  );

  const plan = useMemo(
    () => (aiEnrichment ? { ...basePlan, ...aiEnrichment } : basePlan),
    [basePlan, aiEnrichment],
  );

  const enrichPlanWithAi = useCallback(async () => {
    if (isEnriching) return;
    setIsEnriching(true);
    const data = await fetchPlanEnrichment(profile, currentPm25, locale);
    if (data?.plan) {
      setAiEnrichment(data.plan);
      setPlanMode(data.meta?.mode === 'ai' ? 'ai' : 'rule-based');
    }
    setIsEnriching(false);
  }, [profile, currentPm25, locale, isEnriching]);

  return { plan, planMode, isEnriching, enrichPlanWithAi };
}
