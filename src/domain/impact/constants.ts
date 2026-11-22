/**
 * @file constants.ts
 * @description Impact calculation constants and physical environmental boundaries.
 */

/**
 * Maximum physical ceiling for domestic exposure reduction (85%).
 * Even with hospital-grade filtration, envelope leaks and outdoor ingress limit real-world reduction.
 */
export const MAX_PHYSICAL_EXPOSURE_REDUCTION_PCT = 85;

/** Maximum realistic domestic carbon abatement per household per week (kg CO2e). */
export const MAX_REALISTIC_CO2E_KG_PER_WEEK = 100;

/** Number of weeks per calendar year for annualizing emissions. */
export const WEEKS_PER_YEAR = 52;
