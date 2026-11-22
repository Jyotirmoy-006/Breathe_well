/**
 * @file ranking.ts
 * @description Ranking logic for indoor air quality interventions by impact, effort, and cost.
 */

import type { ActionCost } from '@/domain/catalog/types';

import type { PlanActionItem } from './types';

const COST_RANK_MEDIUM = 2;
const COST_RANK_HIGH = 3;

const COST_ORDER: Record<ActionCost, number> = {
  free: 0,
  low: 1,
  medium: COST_RANK_MEDIUM,
  high: COST_RANK_HIGH,
};

function compareIndoorHacks(a: PlanActionItem, b: PlanActionItem): number {
  const impactDiff =
    b.action.coefficients.pm25ExposureReductionPct.high -
    a.action.coefficients.pm25ExposureReductionPct.high;
  if (impactDiff !== 0) return impactDiff;

  const effortDiff = a.action.effort - b.action.effort;
  if (effortDiff !== 0) return effortDiff;

  return COST_ORDER[a.action.cost] - COST_ORDER[b.action.cost];
}

/**
 * Ranks indoor air hacks: impact descending, effort ascending, cost ascending.
 *
 * @param actions - Unordered indoor action items.
 * @returns Sorted items with sequential priorities.
 */
export function rankHomeActions(actions: readonly PlanActionItem[]): readonly PlanActionItem[] {
  return [...actions].sort(compareIndoorHacks).map((item, idx) => ({
    ...item,
    priority: idx + 1,
  }));
}
