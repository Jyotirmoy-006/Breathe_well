/**
 * @file timelineChartMath.ts
 * @description Coordinate math and SVG path string generation for the 48-hour timeline area chart.
 */

import type { TimelineHour } from './types';

export const SVG_WIDTH = 800;
export const CHART_LEFT = 50;
export const CHART_RIGHT = 790;
export const CHART_WIDTH = 740;
export const CHART_BOTTOM = 175;
export const CHART_HEIGHT = 145;
export const MIN_WINDOW_WIDTH = 20;

export function getYForValue(val: number, maxPm25: number): number {
  const safeMax = Math.max(1, maxPm25);
  const ratio = Math.max(0, Math.min(1, val / safeMax));
  return CHART_BOTTOM - ratio * (CHART_HEIGHT - 10);
}

export function buildPathString(
  hourly: readonly TimelineHour[],
  maxPm25: number,
): { line: string; area: string } {
  if (hourly.length === 0) return { line: '', area: '' };
  const count = hourly.length;

  const points = hourly.map((h, i) => {
    const x = count === 1 ? CHART_LEFT : CHART_LEFT + (i / (count - 1)) * CHART_WIDTH;
    const y = getYForValue(h.pm25, maxPm25);
    return `${String(x)},${String(y)}`;
  });

  const line = `M${points.join(' L')}`;
  const area = `${line} L${String(CHART_RIGHT)},${String(CHART_BOTTOM)} L${String(CHART_LEFT)},${String(CHART_BOTTOM)} Z`;
  return { line, area };
}

export function computeWindowRect(
  startIdx: number,
  endIdx: number,
  total: number,
): { x: number; width: number } {
  if (total <= 1) return { x: CHART_LEFT, width: CHART_WIDTH };
  const divisor = total - 1;
  const x = CHART_LEFT + (startIdx / divisor) * CHART_WIDTH;
  const width = Math.max(MIN_WINDOW_WIDTH, ((endIdx - startIdx + 1) / divisor) * CHART_WIDTH);
  return { x, width };
}
