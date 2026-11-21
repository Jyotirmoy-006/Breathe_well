/**
 * @file TimelineSvgChart.tsx
 * @description Hand-crafted accessible SVG area chart for 48-hour PM2.5 concentration with window bands.
 */

import type React from 'react';

import type { TimelineWindows } from '../../domain/planner/types';

import { TimelineSvgBands } from './TimelineSvgBands';
import { TimelineSvgMarker } from './TimelineSvgMarker';
import type { TimelineHour } from './types';
import { useTimelineChartGeometry } from './useTimelineChartGeometry';

interface SvgChartProps {
  readonly hourly: readonly TimelineHour[];
  readonly windows: TimelineWindows;
  readonly selectedIndex: number;
  readonly onSelectIndex: (idx: number) => void;
}

/**
 * Custom SVG area chart plotting hourly pollutant concentrations without external dependencies.
 */
export function TimelineSvgChart({
  hourly,
  windows,
  selectedIndex,
  onSelectIndex,
}: SvgChartProps): React.JSX.Element {
  const { line, area, bestRect, avoidRect, scrubberX, handleClick } = useTimelineChartGeometry(
    hourly,
    windows,
    selectedIndex,
    onSelectIndex,
  );

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-stone-300 bg-white/70 p-3 backdrop-blur-xs dark:border-stone-800 dark:bg-stone-900/70">
      <svg
        viewBox="0 0 800 200"
        className="w-full h-44 sm:h-52 cursor-pointer select-none"
        onClick={handleClick}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="timeline-area-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A5341" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#1A5341" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <TimelineSvgBands bestRect={bestRect} avoidRect={avoidRect} />
        <path d={area} fill="url(#timeline-area-gradient)" />
        <path
          d={line}
          fill="none"
          stroke="#1A5341"
          strokeWidth="2.5"
          className="dark:stroke-[#2DD4BF]"
        />
        <TimelineSvgMarker scrubberX={scrubberX} />
      </svg>
    </div>
  );
}
