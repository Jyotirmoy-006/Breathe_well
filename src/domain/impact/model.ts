/**
 * @file model.ts
 * @description Pure engine combining exposure reductions and carbon offsets without double-counting.
 */

import type { ActionCatalogEntry, ActionConfidence } from '@/domain/catalog/types';
import { createKgCo2e } from '@/domain/types';
import type { Percentage } from '@/domain/types';

import {
  MAX_PHYSICAL_EXPOSURE_REDUCTION_PCT,
  MAX_REALISTIC_CO2E_KG_PER_WEEK,
  WEEKS_PER_YEAR,
} from './constants';
import type { CombinedImpact } from './types';

const PERCENTAGE_FACTOR = 100;
const DECIMAL_PRECISION = 10;

function roundToOneDecimal(val: number): number {
  return Math.round(val * DECIMAL_PRECISION) / DECIMAL_PRECISION;
}

function computeCombinedReduction(
  actions: readonly ActionCatalogEntry[],
  bound: 'low' | 'high',
): Percentage {
  let product = 1.0;
  for (const action of actions) {
    const pct = action.coefficients.pm25ExposureReductionPct[bound];
    const fraction = Math.max(0, Math.min(PERCENTAGE_FACTOR, pct)) / PERCENTAGE_FACTOR;
    product *= 1.0 - fraction;
  }
  const rawPct = (1.0 - product) * PERCENTAGE_FACTOR;
  const cappedPct = Math.min(MAX_PHYSICAL_EXPOSURE_REDUCTION_PCT, roundToOneDecimal(rawPct));
  return cappedPct as Percentage;
}

function computeAdditiveCo2e(
  actions: readonly ActionCatalogEntry[],
  bound: 'low' | 'high',
): number {
  let total = 0;
  for (const action of actions) {
    total += action.coefficients.co2eKgPerWeek[bound];
  }
  const rounded = roundToOneDecimal(total);
  return Math.min(MAX_REALISTIC_CO2E_KG_PER_WEEK, rounded);
}

function resolveOverallConfidence(actions: readonly ActionCatalogEntry[]): ActionConfidence {
  if (actions.length === 0) {
    return 'high';
  }
  if (actions.some((a) => a.coefficients.confidence === 'assumption')) {
    return 'assumption';
  }
  if (actions.some((a) => a.coefficients.confidence === 'medium')) {
    return 'medium';
  }
  return 'high';
}

/**
 * Combines catalog coefficients across multiple actions into a unified impact assessment.
 *
 * @param actions - Interventions selected for implementation.
 * @returns Combined impact with multiplicative exposure reduction and additive carbon savings.
 */
export function combineActionImpacts(actions: readonly ActionCatalogEntry[]): CombinedImpact {
  const sorted = [...actions].sort((a, b) => a.id.localeCompare(b.id));
  const lowRed = computeCombinedReduction(sorted, 'low');
  const highRed = computeCombinedReduction(sorted, 'high');

  const lowCo2eWeek = computeAdditiveCo2e(sorted, 'low');
  const highCo2eWeek = computeAdditiveCo2e(sorted, 'high');

  const lowCo2eYear = roundToOneDecimal(lowCo2eWeek * WEEKS_PER_YEAR);
  const highCo2eYear = roundToOneDecimal(highCo2eWeek * WEEKS_PER_YEAR);

  const confidence = resolveOverallConfidence(sorted);
  const basis =
    'Multiplicative exposure model: R = 1 - Π(1 - r_i) capped at 85% physical ceiling. ' +
    'Additive carbon accounting across independent fuel and transport substitutions.';

  return {
    exposureReductionPct: { low: lowRed, high: highRed },
    co2eKgPerWeek: { low: createKgCo2e(lowCo2eWeek), high: createKgCo2e(highCo2eWeek) },
    co2eKgPerYear: { low: createKgCo2e(lowCo2eYear), high: createKgCo2e(highCo2eYear) },
    confidence,
    basis,
    actionCount: actions.length,
  };
}
