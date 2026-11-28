/**
 * @file AttributionContent.tsx
 * @description Technical attributions for AI models, observational APIs, and health standards.
 */

import type React from 'react';

export function AttributionContent(): React.JSX.Element {
  return (
    <div className="space-y-4 text-xs text-foreground">
      <div className="rounded-md border border-border p-3 bg-card">
        <h4 className="font-semibold text-primary">Google Gemini AI Models</h4>
        <p className="mt-1 text-muted-foreground">
          Powered by Google Gemini 3 Flash Preview (<code>gemini-3-flash-preview</code>). Generates
          schema-structured low-emission routines, lifestyle swap rationales, and grounded smog
          mitigations. Enforces strict CPCB-grounded guardrails with zero clinical medical
          prescriptions or dosages.
        </p>
      </div>

      <div className="rounded-md border border-border p-3 bg-card">
        <h4 className="font-semibold">Open-Meteo Air Quality & Weather API</h4>
        <p className="mt-1 text-muted-foreground">
          Atmospheric forecasts provided by the Copernicus Atmosphere Monitoring Service (CAMS)
          global atmospheric composition model at ~11 km resolution.
        </p>
      </div>

      <div className="rounded-md border border-border p-3 bg-card">
        <h4 className="font-semibold">Regulatory Standards</h4>
        <p className="mt-1 text-muted-foreground">
          Air Quality Sub-Index breakpoints and health advisories follow the Central Pollution
          Control Board (CPCB India) and SAFAR standards. WHO 2021 Global Air Quality Guidelines
          define the 5 µg/m³ annual and 15 µg/m³ 24-hour targets.
        </p>
      </div>
    </div>
  );
}
