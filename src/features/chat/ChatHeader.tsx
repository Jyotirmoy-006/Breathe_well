/**
 * @file ChatHeader.tsx
 * @description Header for the grounded action plan follow-up chat drawer.
 */

import type React from 'react';

export function ChatHeader(): React.JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#1A5341] dark:bg-[#2DD4BF]" aria-hidden="true" />
        <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
          Have a question about your plan?
        </h3>
      </div>
      <span className="text-xs font-mono text-stone-600 dark:text-stone-400 bg-stone-200/60 dark:bg-stone-800 px-2 py-0.5 rounded">
        CPCB & Plan Grounded
      </span>
    </div>
  );
}
