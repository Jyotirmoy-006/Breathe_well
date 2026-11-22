/**
 * @file microenvironmentDose.ts
 * @description Inhaled dose interval estimator based on standard 80/10/10 microenvironment time-budget.
 */

import type { UserProfile } from '@/domain/profile/types';

import {
  ADULT_DAILY_INHALATION_M3_HIGH,
  ADULT_DAILY_INHALATION_M3_LOW,
  DEMO_CHILDREN_FACTOR,
  DEMO_ELDERLY_FACTOR,
  DEMO_SENSITIVE_FACTOR,
  INFILTRATION_INDOORS_HOME_NO_PURIFIER,
  INFILTRATION_INDOORS_HOME_WITH_PURIFIER,
  INFILTRATION_OUTDOORS,
  INFILTRATION_TRANSIT_CAR_RECIRC,
  INFILTRATION_TRANSIT_METRO,
  INFILTRATION_TRANSIT_OPEN,
  MICROENV_COMMUTE_WEIGHT,
  MICROENV_INDOOR_WEIGHT,
  MICROENV_OUTDOOR_WEIGHT,
} from './constants';
import type { InhaledDoseRange } from './types';

const PERCENTAGE_BASE = 100;

function resolveTransitInfiltration(commuteMode?: string): number {
  if (commuteMode === 'car_ac') return INFILTRATION_TRANSIT_CAR_RECIRC;
  if (commuteMode === 'metro_bus') return INFILTRATION_TRANSIT_METRO;
  return INFILTRATION_TRANSIT_OPEN;
}

function computeWeightedInfiltration(profile?: Partial<UserProfile>): number {
  const indoor = profile?.hasAirPurifier
    ? INFILTRATION_INDOORS_HOME_WITH_PURIFIER
    : INFILTRATION_INDOORS_HOME_NO_PURIFIER;
  const transit = resolveTransitInfiltration(profile?.commuteMode);

  return (
    MICROENV_INDOOR_WEIGHT * indoor +
    MICROENV_COMMUTE_WEIGHT * transit +
    MICROENV_OUTDOOR_WEIGHT * INFILTRATION_OUTDOORS
  );
}

function computeDemographicMultiplier(profile?: Partial<UserProfile>): number {
  let multiplier = 1.0;
  if (profile?.children) multiplier += DEMO_CHILDREN_FACTOR;
  if (profile?.elderly) multiplier += DEMO_ELDERLY_FACTOR;
  if (profile?.sensitiveGroup) multiplier += DEMO_SENSITIVE_FACTOR;
  return multiplier;
}

/**
 * Computes estimated daily inhaled PM2.5 dose interval (80% indoor, 10% commute, 10% outdoor).
 *
 * @param ambientPm25 - Ambient PM2.5 in µg/m³.
 * @param reductionPct - Low and high bounds of simulated protection.
 * @param profile - Demographic and transit attributes.
 * @returns Range object and formatted string (e.g. '320–480 µg/day').
 */
export function computeMicroenvironmentDoseRange(
  ambientPm25: number,
  reductionPct: { low: number; high: number },
  profile?: Partial<UserProfile>,
): { dose: InhaledDoseRange; formatted: string } {
  const weightedInf = computeWeightedInfiltration(profile);
  const baseConc = ambientPm25 * weightedInf;

  const concLow = baseConc * (1 - reductionPct.high / PERCENTAGE_BASE);
  const concHigh = baseConc * (1 - reductionPct.low / PERCENTAGE_BASE);

  const demoMultiplier = computeDemographicMultiplier(profile);
  const low = Math.round(concLow * ADULT_DAILY_INHALATION_M3_LOW * demoMultiplier);
  const high = Math.round(concHigh * ADULT_DAILY_INHALATION_M3_HIGH * demoMultiplier);

  return {
    dose: { low, high },
    formatted: `${low.toLocaleString()}–${high.toLocaleString()} µg/day`,
  };
}
