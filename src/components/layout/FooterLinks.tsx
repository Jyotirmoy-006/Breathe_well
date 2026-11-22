/**
 * @file FooterLinks.tsx
 * @description Outbound links for regulatory and observational data sources and model attributions.
 */

import type React from 'react';

import { AttributionModal } from './AttributionModal';

export function FooterLinks(): React.JSX.Element {
  return (
    <div className="flex flex-wrap items-center gap-4 text-xs">
      <a
        href="https://open-meteo.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-foreground"
      >
        Open-Meteo API
      </a>
      <a
        href="https://app.cpcbccr.com/AQI_India/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-foreground"
      >
        CPCB India AQI
      </a>
      <a
        href="https://safar.tropmet.res.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-foreground"
      >
        SAFAR Air Quality
      </a>
      <a
        href="https://deepmind.google/technologies/gemini/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-foreground"
      >
        Google Gemini AI
      </a>
      <AttributionModal />
    </div>
  );
}
