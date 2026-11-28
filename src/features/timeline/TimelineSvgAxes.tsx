/**
 * @file TimelineSvgAxes.tsx
 * @description Accessible SVG axis ticks, gridlines, and numeric concentration/time labels.
 */

import type React from 'react';

import {
  CHART_BOTTOM,
  CHART_LEFT,
  CHART_RIGHT,
  CHART_WIDTH,
  getYForValue,
} from './timelineChartMath';
import type { TimelineHour } from './types';

export interface TimelineSvgAxesProps {
  readonly maxPm25: number;
  readonly hourly: readonly TimelineHour[];
}

interface YAxisLevel {
  readonly val: number;
  readonly y: number;
}

function computeYLevels(maxPm25: number): readonly YAxisLevel[] {
  const peak = Math.round(maxPm25);
  const midHigh = Math.round((maxPm25 * 2) / 3);
  const midLow = Math.round(maxPm25 / 3);
  return [
    { val: peak, y: getYForValue(peak, maxPm25) },
    { val: midHigh, y: getYForValue(midHigh, maxPm25) },
    { val: midLow, y: getYForValue(midLow, maxPm25) },
    { val: 0, y: CHART_BOTTOM },
  ];
}

interface XAxisTick {
  readonly x: number;
  readonly label: string;
  readonly anchor: 'start' | 'middle' | 'end';
}

function computeXTicks(count: number): readonly XAxisTick[] {
  if (count <= 1) return [{ x: CHART_LEFT, label: 'Now', anchor: 'start' }];
  const divisor = count - 1;
  const quarters = [0, 0.25, 0.5, 0.75, 1];
  const labels = ['Now', '+12h', '+24h', '+36h', '+48h'];
  const anchors: ('start' | 'middle' | 'end')[] = ['start', 'middle', 'middle', 'middle', 'end'];

  return quarters.map((q, i) => {
    const idx = Math.min(count - 1, Math.round(q * divisor));
    const x = CHART_LEFT + (idx / divisor) * CHART_WIDTH;
    const label = labels[i] ?? `+${String(Math.round(q * 48))}h`;
    const anchor = anchors[i] ?? 'middle';
    return { x, label, anchor };
  });
}

function TimelineYAxisGrid({
  yLevels,
}: {
  readonly yLevels: readonly YAxisLevel[];
}): React.JSX.Element {
  return (
    <>
      <text
        x={CHART_LEFT - 6}
        y={22}
        textAnchor="end"
        className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px] font-semibold"
      >
        µg/m³
      </text>
      {yLevels.map((lvl) => (
        <g key={`y-${String(lvl.val)}`}>
          <line
            x1={CHART_LEFT}
            y1={lvl.y}
            x2={CHART_RIGHT}
            y2={lvl.y}
            stroke="currentColor"
            strokeDasharray="3 3"
            className="stroke-stone-300 dark:stroke-stone-700/60"
            strokeWidth="1"
          />
          <text
            x={CHART_LEFT - 6}
            y={lvl.y + 3}
            textAnchor="end"
            className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px]"
          >
            {lvl.val}
          </text>
        </g>
      ))}
    </>
  );
}

function TimelineXAxisTicks({
  xTicks,
}: {
  readonly xTicks: readonly XAxisTick[];
}): React.JSX.Element {
  return (
    <>
      <line
        x1={CHART_LEFT}
        y1={CHART_BOTTOM}
        x2={CHART_RIGHT}
        y2={CHART_BOTTOM}
        stroke="currentColor"
        className="stroke-stone-400 dark:stroke-stone-600"
        strokeWidth="1"
      />
      {xTicks.map((tick) => (
        <g key={`x-${tick.label}`}>
          <line
            x1={tick.x}
            y1={CHART_BOTTOM}
            x2={tick.x}
            y2={CHART_BOTTOM + 5}
            stroke="currentColor"
            className="stroke-stone-400 dark:stroke-stone-600"
            strokeWidth="1"
          />
          <text
            x={tick.x}
            y={CHART_BOTTOM + 20}
            textAnchor={tick.anchor}
            className="fill-stone-600 dark:fill-stone-400 font-mono text-[11px] font-medium"
          >
            {tick.label}
          </text>
        </g>
      ))}
    </>
  );
}

export function TimelineSvgAxes({ maxPm25, hourly }: TimelineSvgAxesProps): React.JSX.Element {
  const yLevels = computeYLevels(maxPm25);
  const xTicks = computeXTicks(hourly.length);

  return (
    <g className="select-none pointer-events-none" aria-hidden="true">
      <TimelineYAxisGrid yLevels={yLevels} />
      <TimelineXAxisTicks xTicks={xTicks} />
    </g>
  );
}
