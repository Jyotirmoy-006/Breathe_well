/**
 * @file TimelineWindowBadges.tsx
 * @description Highlight cards displaying the safest outdoor ventilation window and peak exposure window.
 */

import type React from 'react';

import { Badge } from '@/components/ui/Badge';
import type { TimelineWindows } from '@/domain/planner/types';

import { formatWindowRange } from './timelineHourFormat';

export interface TimelineWindowBadgesProps {
  readonly windows: TimelineWindows;
}

export function TimelineWindowBadges({ windows }: TimelineWindowBadgesProps): React.JSX.Element {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="flex flex-col justify-between gap-2 p-3.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 min-h-[92px]">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <Badge variant="Good" size="sm">
            Best window to go out
          </Badge>
          <span className="font-bold text-xs text-emerald-950 dark:text-emerald-200">
            {formatWindowRange(windows.bestWindow.startHour, windows.bestWindow.endHour)}
          </span>
        </div>
        <p className="text-xs text-emerald-800 dark:text-emerald-300">
          Avg {windows.bestWindow.averagePm25} µg/m³. {windows.bestWindow.recommendation}
        </p>
      </div>

      <div className="flex flex-col justify-between gap-2 p-3.5 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/40 min-h-[92px]">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <Badge variant="Very Poor" size="sm">
            Avoid outdoor exposure
          </Badge>
          <span className="font-bold text-xs text-rose-950 dark:text-rose-200">
            {formatWindowRange(windows.avoidWindow.startHour, windows.avoidWindow.endHour)}
          </span>
        </div>
        <p className="text-xs text-rose-800 dark:text-rose-300">
          Avg {windows.avoidWindow.averagePm25} µg/m³. {windows.avoidWindow.recommendation}
        </p>
      </div>
    </div>
  );
}
