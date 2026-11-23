/**
 * @file TimelineSvgLegend.tsx
 * @description Accessible visual legend for the 48-hour timeline SVG chart.
 */

import type React from 'react';

export function TimelineSvgLegend(): React.JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-1 text-xs text-stone-600 dark:text-stone-400">
      <div className="flex items-center gap-3.5 flex-wrap">
        <span className="inline-flex items-center gap-1.5 font-medium text-stone-800 dark:text-stone-200">
          <span className="w-3.5 h-0.5 bg-primary rounded-full inline-block" />
          PM2.5 (µg/m³)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500/30 border border-emerald-500 inline-block" />
          Best window
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-rose-500/30 border border-rose-500 inline-block" />
          Avoid exposure
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
          Active time
        </span>
      </div>
      <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400 hidden sm:inline">
        Click curve to jump
      </span>
    </div>
  );
}
