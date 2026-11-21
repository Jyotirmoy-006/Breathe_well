/**
 * @file ImpactHeader.tsx
 * @description Header for Section 05 Your impact.
 */

import type React from 'react';

export function ImpactHeader(): React.JSX.Element {
  return (
    <div className="flex items-center gap-3 border-b border-stone-300 dark:border-stone-800 pb-3">
      <span className="font-mono text-xs font-bold text-[#1A5341] dark:text-[#2DD4BF] tracking-wider uppercase">
        05
      </span>
      <h2 id="section-your-impact" className="text-xl sm:text-2xl font-bold font-serif">
        Your impact
      </h2>
    </div>
  );
}
