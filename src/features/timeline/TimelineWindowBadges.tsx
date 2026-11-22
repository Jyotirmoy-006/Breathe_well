/**
 * @file TimelineWindowBadges.tsx
 * @description Highlight cards displaying the safest outdoor ventilation window and peak exposure window.
 */

import type React from 'react';

import { Badge } from '@/components/ui/Badge';
import type { TimelineWindows } from '@/domain/planner/types';

import { formatHour12 } from './timelineHourFormat';

export interface TimelineWindowBadgesProps {
  readonly windows: TimelineWindows;
}

export function TimelineWindowBadges({ windows }: TimelineWindowBadgesProps): React.JSX.Element {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="flex items-start gap-3 p-3.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40">
        <Badge variant="Good" size="sm">
          Best window to go out
        </Badge>
        <div className="text-xs">
          <span className="font-bold text-emerald-950 dark:text-emerald-200">
            {formatHour12(windows.bestWindow.startHour)} –{' '}
            {formatHour12(windows.bestWindow.endHour)}
          </span>
          <p className="text-emerald-800 dark:text-emerald-300 mt-0.5">
            Avg {windows.bestWindow.averagePm25} µg/m³. {windows.bestWindow.recommendation}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 p-3.5 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/40">
        <Badge variant="Very Poor" size="sm">
          Avoid outdoor exposure
        </Badge>
        <div className="text-xs">
          <span className="font-bold text-rose-950 dark:text-rose-200">
            {formatHour12(windows.avoidWindow.startHour)} –{' '}
            {formatHour12(windows.avoidWindow.endHour)}
          </span>
          <p className="text-rose-800 dark:text-rose-300 mt-0.5">
            Avg {windows.avoidWindow.averagePm25} µg/m³. {windows.avoidWindow.recommendation}
          </p>
        </div>
      </div>
    </div>
  );
}
