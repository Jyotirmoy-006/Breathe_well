/**
 * @file HeroHeader.tsx
 * @description Header for Section 01 Air now with preview badge when timeline is scrubbed.
 */

import type React from 'react';

export interface HeroHeaderProps {
  readonly scrubberPm25?: number | null | undefined;
  readonly locationName?: string | undefined;
  readonly isFallback?: boolean | undefined;
}

export function HeroHeader({
  scrubberPm25,
  locationName,
  isFallback,
}: HeroHeaderProps): React.JSX.Element {
  return (
    <div className="flex items-center gap-3 border-b border-stone-300 dark:border-stone-800 pb-3 flex-wrap">
      <span className="font-mono text-xs font-bold text-primary tracking-wider uppercase">01</span>
      <h2 id="section-air-now" className="text-xl sm:text-2xl font-bold font-serif">
        Air now
      </h2>
      {locationName && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary">
          <span aria-hidden="true">📍</span>
          <span>{locationName} · modelled forecast</span>
        </span>
      )}
      {isFallback && (
        <span className="text-xs font-mono bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 px-2 py-0.5 rounded border border-amber-300 dark:border-amber-800">
          sample data (offline fallback)
        </span>
      )}
      {scrubberPm25 !== null && scrubberPm25 !== undefined && (
        <span className="ml-auto text-xs font-mono bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 px-2 py-0.5 rounded border border-amber-300 dark:border-amber-800">
          Timeline preview: {scrubberPm25} µg/m³
        </span>
      )}
    </div>
  );
}
