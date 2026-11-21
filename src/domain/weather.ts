/**
 * @file weather.ts
 * @description Domain types and constants for atmospheric weather explainer and stagnation indicators.
 */

/** Structured atmospheric explainer identifying why pollution is trapped. */
export interface WeatherExplainer {
  readonly isStagnant: boolean;
  readonly isShallowBoundaryLayer: boolean;
  readonly hasTemperatureInversion: boolean;
  readonly summary: string;
  readonly factors: readonly string[];
  readonly currentWindSpeedKmh: number;
  readonly currentBoundaryLayerHeightM: number;
  readonly currentTemperatureC: number;
}
