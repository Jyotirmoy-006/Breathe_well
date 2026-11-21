/**
 * @file ModelCitations.tsx
 * @description Regulatory standards and scientific peer-reviewed citations.
 */

import type React from 'react';

export function ModelCitations(): React.JSX.Element {
  return (
    <section className="space-y-1.5 pt-2 border-t border-stone-200 dark:border-stone-800">
      <h4 className="font-bold text-stone-900 dark:text-stone-100">
        Scientific Sources & Citations
      </h4>
      <ul className="list-disc pl-4 space-y-1 text-xs text-stone-600 dark:text-stone-400">
        <li>WHO Global Air Quality Guidelines (2021 update)</li>
        <li>Central Pollution Control Board (CPCB) National Air Quality Index standard</li>
        <li>US EPA Air Quality Criteria for Particulate Matter (EPA/600/P-99/002)</li>
        <li>Peer-reviewed building envelope infiltration coefficients for Indian housing stock</li>
      </ul>
    </section>
  );
}
