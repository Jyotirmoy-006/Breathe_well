/**
 * @file VerdictAttribution.tsx
 * @description Honest attribution and regulatory cross-verification notice.
 */

import type React from 'react';

import { InfoIcon } from '@/components/ui';

export function VerdictAttribution(): React.JSX.Element {
  return (
    <div className="flex items-start gap-2 text-xs text-stone-600 dark:text-stone-400">
      <InfoIcon className="h-4 w-4 shrink-0 text-stone-500 mt-0.5" />
      <p>
        Modelled estimate by{' '}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-stone-800 dark:hover:text-stone-200"
        >
          Open-Meteo
        </a>
        . Cross-verify with{' '}
        <a
          href="https://app.cpcbccr.com/AQI_India/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-stone-800 dark:hover:text-stone-200"
        >
          CPCB / SAFAR
        </a>{' '}
        monitors before vigorous outdoor training.
      </p>
    </div>
  );
}
