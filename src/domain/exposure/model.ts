/**
 * @file model.ts
 * @description Pure deterministic 24-hour inhaled PM2.5 exposure simulation model.
 */

import type { CommuteMode } from '@/domain/profile/types';
import { createPm25UgM3 } from '@/domain/types';
import type { Percentage } from '@/domain/types';

import {
  ADULT_DAILY_INHALATION_M3_HIGH,
  ADULT_DAILY_INHALATION_M3_LOW,
  DEFAULT_COMMUTE_HOURS,
  DEFAULT_OUTDOOR_HOURS,
  DEMO_CHILDREN_FACTOR,
  DEMO_ELDERLY_FACTOR,
  DEMO_SENSITIVE_FACTOR,
  INFILTRATION_INDOORS_HOME_NO_PURIFIER,
  INFILTRATION_INDOORS_HOME_WITH_PURIFIER,
  INFILTRATION_OUTDOORS,
  INFILTRATION_TRANSIT_CAR_RECIRC,
  INFILTRATION_TRANSIT_METRO,
  INFILTRATION_TRANSIT_OPEN,
} from './constants';
import type {
  ExposureMicroenvironment,
  ExposureModelInput,
  ExposureModelResult,
  HourlyExposurePoint,
  InhaledDoseRange,
} from './types';

function resolveMicroenvironment(
  hour: number,
  commuteMode: CommuteMode,
  commuteHours: readonly number[],
  outdoorHours: readonly number[],
): ExposureMicroenvironment {
  if (commuteMode !== 'wfh' && commuteHours.includes(hour)) {
    return 'transit';
  }
  if (outdoorHours.includes(hour)) {
    return 'outdoors';
  }
  return 'indoors_home';
}

function resolveInfiltrationFactor(
  env: ExposureMicroenvironment,
  commuteMode: CommuteMode,
  hasPurifier: boolean,
): number {
  if (env === 'outdoors') {
    return INFILTRATION_OUTDOORS;
  }
  if (env === 'indoors_home') {
    return hasPurifier
      ? INFILTRATION_INDOORS_HOME_WITH_PURIFIER
      : INFILTRATION_INDOORS_HOME_NO_PURIFIER;
  }
  if (commuteMode === 'metro_bus') {
    return INFILTRATION_TRANSIT_METRO;
  }
  if (commuteMode === 'car_ac') {
    return INFILTRATION_TRANSIT_CAR_RECIRC;
  }
  return INFILTRATION_TRANSIT_OPEN;
}

function computeHourlyPoint(
  _hour: number,
  ambientPm25: number,
  factor: number,
  mitigationFraction: number,
): { baseline: number; mitigated: number } {
  const baseline = ambientPm25 * factor;
  const mitigated = baseline * (1 - mitigationFraction);
  return { baseline, mitigated };
}

const PERCENTAGE_BASE = 100;
const DECIMAL_ROUNDING_SCALE = 10;
const DEFAULT_FALLBACK_HOURS = 1;

function roundToOneDecimal(value: number): number {
  return Math.round(value * DECIMAL_ROUNDING_SCALE) / DECIMAL_ROUNDING_SCALE;
}

interface AccumulatedExposure {
  totalBaseline: number;
  totalMitigated: number;
  points: HourlyExposurePoint[];
}

function accumulateExposurePoints(
  input: ExposureModelInput,
  commuteHours: readonly number[],
  outdoorHours: readonly number[],
  mitigationFraction: number,
): AccumulatedExposure {
  let totalBaseline = 0;
  let totalMitigated = 0;
  const points: HourlyExposurePoint[] = [];

  for (const point of input.hourlyAmbient) {
    const env = resolveMicroenvironment(
      point.hour,
      input.profile.commuteMode,
      commuteHours,
      outdoorHours,
    );
    const factor = resolveInfiltrationFactor(
      env,
      input.profile.commuteMode,
      input.profile.hasAirPurifier,
    );
    const { baseline, mitigated } = computeHourlyPoint(
      point.hour,
      point.ambientPm25,
      factor,
      mitigationFraction,
    );

    totalBaseline += baseline;
    totalMitigated += mitigated;
    points.push({
      hour: point.hour,
      microenvironment: env,
      ambientPm25: point.ambientPm25,
      baselineInhaledPm25: createPm25UgM3(roundToOneDecimal(baseline)),
      mitigatedInhaledPm25: createPm25UgM3(roundToOneDecimal(mitigated)),
    });
  }

  return { totalBaseline, totalMitigated, points };
}

function computeDemographicFactor(profile?: ExposureModelInput['profile']): number {
  let factor = 1.0;
  if (profile?.children) factor += DEMO_CHILDREN_FACTOR;
  if (profile?.elderly) factor += DEMO_ELDERLY_FACTOR;
  if (profile?.sensitiveGroup) factor += DEMO_SENSITIVE_FACTOR;
  return factor;
}

function computeInhaledDose(
  mitigatedUgM3Hours: number,
  hoursCount: number,
  demographicFactor: number,
): { inhaledDoseUgDay: InhaledDoseRange; inhaledDoseRangeFormatted: string } {
  const avgMitigated = hoursCount > 0 ? mitigatedUgM3Hours / hoursCount : 0;
  const lowDose = Math.round(avgMitigated * ADULT_DAILY_INHALATION_M3_LOW * demographicFactor);
  const highDose = Math.round(avgMitigated * ADULT_DAILY_INHALATION_M3_HIGH * demographicFactor);
  return {
    inhaledDoseUgDay: { low: lowDose, high: highDose },
    inhaledDoseRangeFormatted: `${lowDose.toLocaleString()}–${highDose.toLocaleString()} µg/day`,
  };
}

/**
 * Computes 24-hour inhaled PM2.5 exposure based on user activities and ambient levels.
 *
 * @param input - Exposure model configuration parameters.
 * @returns Comprehensive exposure metrics and hourly breakdown.
 */
export function computeDailyExposure(input: ExposureModelInput): ExposureModelResult {
  const commuteHours = input.commuteHours ?? DEFAULT_COMMUTE_HOURS;
  const outdoorHours = input.outdoorHours ?? DEFAULT_OUTDOOR_HOURS;
  const rawMitigation = Math.max(0, Math.min(PERCENTAGE_BASE, input.actionMitigationPct ?? 0));
  const mitigationFraction = rawMitigation / PERCENTAGE_BASE;

  const { totalBaseline, totalMitigated, points } = accumulateExposurePoints(
    input,
    commuteHours,
    outdoorHours,
    mitigationFraction,
  );

  const hoursCount = points.length > 0 ? points.length : DEFAULT_FALLBACK_HOURS;
  const reductionRaw =
    totalBaseline > 0 ? ((totalBaseline - totalMitigated) / totalBaseline) * PERCENTAGE_BASE : 0;
  const reduction = roundToOneDecimal(reductionRaw) as Percentage;
  const dose = computeInhaledDose(
    totalMitigated,
    hoursCount,
    computeDemographicFactor(input.profile),
  );

  return {
    baselineExposureUgM3Hours: roundToOneDecimal(totalBaseline),
    mitigatedExposureUgM3Hours: roundToOneDecimal(totalMitigated),
    reductionPercentage: reduction,
    averageBaselineInhaledPm25: createPm25UgM3(roundToOneDecimal(totalBaseline / hoursCount)),
    averageMitigatedInhaledPm25: createPm25UgM3(roundToOneDecimal(totalMitigated / hoursCount)),
    inhaledDoseUgDay: dose.inhaledDoseUgDay,
    inhaledDoseRangeFormatted: dose.inhaledDoseRangeFormatted,
    hourlyPoints: points,
  };
}
