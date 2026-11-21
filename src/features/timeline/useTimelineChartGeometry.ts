/**
 * @file useTimelineChartGeometry.ts
 * @description Hook calculating SVG coordinates and window regions for PM2.5 timeline.
 */

import type React from 'react';

import type { TimelineWindows } from '../../domain/planner/types';

import { buildPathString, computeWindowRect } from './timelineChartMath';
import type { TimelineHour } from './types';

const MIN_SCALE_CEILING = 100;
const SVG_VIEWBOX_WIDTH = 800;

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
  const scrubberX = (selectedIndex / Math.max(1, hourly.length - 1)) * SVG_VIEWBOX_WIDTH;

  const handleClick = (e: React.MouseEvent<SVGSVGElement>): void => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width > 0 ? rect.width : SVG_VIEWBOX_WIDTH;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / width));
    const idx = Math.round(ratio * (hourly.length - 1));
    onSelectIndex(idx);
  };

  return { line, area, bestRect, avoidRect, scrubberX, handleClick };
}
