/**
 * @file VerdictCard.tsx
 * @description Primary plain-language verdict card with meteorological cause explanation.
 */

import type React from 'react';

import type { WeatherExplainer } from '@/server/providers/openMeteoForecast';

export interface VerdictCardProps {
  readonly verdict: string;
  readonly recommendation: string;
  readonly weatherExplainer?: WeatherExplainer | null | undefined;
}

export function VerdictCard({
  verdict,
  recommendation,
  weatherExplainer,
}: VerdictCardProps): React.JSX.Element {
  return (
    <div className="rounded-xl border border-stone-300 dark:border-stone-800 bg-white/60 dark:bg-stone-900/60 p-4 sm:p-5 backdrop-blur-xs">
      <h3 className="text-base sm:text-lg font-bold font-serif text-stone-900 dark:text-stone-100">
        {verdict}
      </h3>
      <p className="mt-1 text-xs sm:text-sm text-stone-700 dark:text-stone-300">{recommendation}</p>

      {weatherExplainer && (
        <div className="mt-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400">
          <span className="font-semibold text-stone-800 dark:text-stone-200">
            Why is it bad today?{' '}
          </span>
          <span>{weatherExplainer.summary}</span>
        </div>
      )}
    </div>
  );
}
