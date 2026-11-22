/**
 * @file constants.ts
 * @description Infiltration and microenvironmental penetration factors for PM2.5 exposure modeling.
 */

/** Infiltration factor for typical urban Indian home without HEPA purifier. */
export const INFILTRATION_INDOORS_HOME_NO_PURIFIER = 0.5;

/** Infiltration factor for indoor home equipped with operational True HEPA purifier. */
export const INFILTRATION_INDOORS_HOME_WITH_PURIFIER = 0.15;

/** Microenvironmental penetration factor for air-conditioned metro / train transit. */
export const INFILTRATION_TRANSIT_METRO = 0.4;

/** Microenvironmental penetration factor for private vehicle with AC recirculation on. */
export const INFILTRATION_TRANSIT_CAR_RECIRC = 0.3;

/** Microenvironmental penetration factor for open commute (two-wheeler, walking, bicycle). */
export const INFILTRATION_TRANSIT_OPEN = 0.95;

/** Microenvironmental penetration factor for unshielded outdoor exposure. */
export const INFILTRATION_OUTDOORS = 1.0;

const MORNING_COMMUTE_HOUR_ONE = 8;
const MORNING_COMMUTE_HOUR_TWO = 9;
const EVENING_COMMUTE_HOUR_ONE = 18;
const EVENING_COMMUTE_HOUR_TWO = 19;
const DEFAULT_EVENING_OUTDOOR_HOUR = 17;

/** Default commuter transit hours (08:00, 09:00, 18:00, 19:00). */
export const DEFAULT_COMMUTE_HOURS: readonly number[] = [
  MORNING_COMMUTE_HOUR_ONE,
  MORNING_COMMUTE_HOUR_TWO,
  EVENING_COMMUTE_HOUR_ONE,
  EVENING_COMMUTE_HOUR_TWO,
];

/** Default evening outdoor recreational hours (17:00). */
export const DEFAULT_OUTDOOR_HOURS: readonly number[] = [DEFAULT_EVENING_OUTDOOR_HOUR];

/** Reference low adult 24-hour minute ventilation volume in m³/day. */
export const ADULT_DAILY_INHALATION_M3_LOW = 12;

/** Reference high adult 24-hour minute ventilation volume in m³/day. */
export const ADULT_DAILY_INHALATION_M3_HIGH = 16;

/** Demographic vulnerability increment for children (higher minute volume/kg). */
export const DEMO_CHILDREN_FACTOR = 0.25;

/** Demographic vulnerability increment for elderly adults (impaired clearance). */
export const DEMO_ELDERLY_FACTOR = 0.15;

/** Demographic vulnerability increment for sensitive respiratory/cardiac groups. */
export const DEMO_SENSITIVE_FACTOR = 0.3;

/** Proportion of daily hours spent indoors at home/office (80%). */
export const MICROENV_INDOOR_WEIGHT = 0.8;

/** Proportion of daily hours spent in transit/commute (10%). */
export const MICROENV_COMMUTE_WEIGHT = 0.1;

/** Proportion of daily hours spent outdoors (10%). */
export const MICROENV_OUTDOOR_WEIGHT = 0.1;
