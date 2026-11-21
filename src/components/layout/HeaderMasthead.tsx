/**
 * @file HeaderMasthead.tsx
 * @description Branding title and subtitle for the journal header masthead.
 */

import type React from 'react';

export function HeaderMasthead(): React.JSX.Element {
  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-black font-serif tracking-tight text-stone-900 dark:text-stone-100">
        SaafSaans{' '}
        <span className="font-normal text-stone-600 dark:text-stone-400 font-sans text-base sm:text-lg">
          (साफ़ साँस)
        </span>
      </h1>
      <p className="text-[11px] font-mono uppercase tracking-wider text-[#1A5341] dark:text-[#2DD4BF]">
        Atmosphere Journal & Smog Defense Protocol
      </p>
    </div>
  );
}
