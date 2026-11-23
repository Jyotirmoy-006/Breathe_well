/**
 * @file useTimelineChartGeometry.ts
 * @description Hook calculating SVG coordinates and window regions for PM2.5 timeline.
 */

import type React from 'react';

import type { TimelineWindows } from '@/domain/planner/types';

import {
  CHART_LEFT,
  CHART_RIGHT,
  CHART_WIDTH,
  SVG_WIDTH,
  buildPathString,
  computeWindowRect,
} from './timelineChartMath';
import type { TimelineHour } from './types';

const MIN_SCALE_CEILING = 100;

export function useTimelineChartGeometry(
  hourly: readonly TimelineHour[],
  windows: TimelineWindows,
  selectedIndex: number,
  onSelectIndex: (idx: number) => void,
) {
  const maxPm25 = Math.max(MIN_SCALE_CEILING, ...hourly.map((h) => h.pm25));
  const { line, area } = buildPathString(hourly, maxPm25);
  const bestRect = computeWindowRect(
    windows.bestWindow.startIndex,
    windows.bestWindow.endIndex,
    hourly.length,
  );
  const avoidRect = computeWindowRect(
    windows.avoidWindow.startIndex,
    windows.avoidWindow.endIndex,
    hourly.length,
  );
  const divisor = Math.max(1, hourly.length - 1);
  const scrubberX = CHART_LEFT + (selectedIndex / divisor) * CHART_WIDTH;

  const handleClick = (e: React.MouseEvent<SVGSVGElement>): void => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width > 0 ? rect.width : SVG_WIDTH;
    const xInSvg = (e.clientX - rect.left) * (SVG_WIDTH / width);
    const clampedX = Math.max(CHART_LEFT, Math.min(CHART_RIGHT, xInSvg));
    const ratio = (clampedX - CHART_LEFT) / CHART_WIDTH;
    const idx = Math.round(ratio * (hourly.length - 1));
    onSelectIndex(idx);
  };

  return { line, area, bestRect, avoidRect, scrubberX, maxPm25, handleClick };
}
