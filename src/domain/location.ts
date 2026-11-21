/**
 * @file location.ts
 * @description Domain types for geocoded location matches and geographic coordinates.
 */

/** Validated location match returned from geocoding. */
export interface GeocodingMatch {
  readonly id: number;
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly admin1?: string | undefined;
  readonly country?: string | undefined;
}
