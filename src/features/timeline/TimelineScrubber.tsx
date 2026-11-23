/**
 * @file TimelineScrubber.tsx
 * @description Accessible keyboard and drag scrubber for inspecting 48 hourly forecast points.
 */

'use client';

import type React from 'react';

import { ScrubberReadout } from './ScrubberReadout';
import { formatHour12 } from './timelineHourFormat';
import type { TimelineHour } from './types';

interface TimelineScrubberProps {
  readonly hourly: readonly TimelineHour[];
  readonly selectedIndex: number;
  readonly onSelectIndex: (idx: number) => void;
  readonly className?: string;
}

function formatHourLabel(isoString: string): string {
  const normalized =
    isoString.includes('T') && isoString.length === 16 ? `${isoString}:00` : isoString;
  const d = new Date(normalized);
  if (!Number.isNaN(d.getTime())) {
    const day = d.toLocaleDateString('en-US', { weekday: 'short' });
    const time = d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    return `${day}, ${time}`;
  }
  return formatHour12(isoString);
}

/**
 * Accessible scrubber allowing fine-grained examination of forecast points.
 */
export function TimelineScrubber({
  hourly,
  selectedIndex,
  onSelectIndex,
  className = '',
}: TimelineScrubberProps): React.JSX.Element {
  const current = hourly[selectedIndex] ?? hourly[0];
  const count = hourly.length;
  const hourLabel = current ? formatHourLabel(current.hourIso) : '';

  return (
    <div className={`space-y-3 ${className}`}>
      {current && <ScrubberReadout current={current} hourLabel={hourLabel} />}

      <div className="flex items-center gap-3">
        <label htmlFor="timeline-scrubber-slider" className="sr-only">
          48-Hour Forecast Timeline Scrubber
        </label>
        <input
          id="timeline-scrubber-slider"
          type="range"
          min={0}
          max={Math.max(0, count - 1)}
          value={selectedIndex}
          onChange={(e) => {
            onSelectIndex(Number(e.target.value));
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              onSelectIndex(Math.max(0, selectedIndex - 1));
            } else if (e.key === 'ArrowRight') {
              onSelectIndex(Math.min(count - 1, selectedIndex + 1));
            }
          }}
          className="w-full h-2.5 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-valuetext={`${hourLabel}, PM2.5 ${String(current?.pm25 ?? 0)}`}
        />
      </div>
    </div>
  );
}
