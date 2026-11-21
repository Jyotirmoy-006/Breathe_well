/**
 * @file ScrubberReadout.tsx
 * @description Header readout badge bar displaying current scrubbed hour, AQI, and PM2.5.
 */

import type React from 'react';

import { Badge } from '../../components/ui/Badge';
import { KeyboardShortcutHint } from '../../components/ui/KeyboardShortcutHint';

import type { TimelineHour } from './types';

export interface ScrubberReadoutProps {
  readonly current: TimelineHour;
  readonly hourLabel: string;
}

export function ScrubberReadout({ current, hourLabel }: ScrubberReadoutProps): React.JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-white/50 dark:bg-stone-900/50">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-sm">{hourLabel}</span>
        <Badge variant={current.cpcbCategory} size="sm">
          {current.cpcbCategory} ({current.cpcbSubIndex} AQI)
        </Badge>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm font-bold text-[#1A5341] dark:text-[#2DD4BF]">
          {current.pm25} µg/m³ PM2.5
        </span>
        <KeyboardShortcutHint shortcut="← / →" />
      </div>
    </div>
  );
}
