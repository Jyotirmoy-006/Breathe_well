/**
 * @file timelineChartMath.ts
 * @description Coordinate math and SVG path string generation for the 48-hour timeline area chart.
 */

import type { TimelineHour } from './types';

const SVG_WIDTH = 800;
const SVG_BASE_Y = 190;
const SVG_HEIGHT_SCALE = 150;
const SVG_BASELINE_OFFSET = 180;
const MIN_WINDOW_WIDTH = 20;

export function buildPathString(
  hourly: readonly TimelineHour[],
  maxPm25: number,
): { line: string; area: string } {
  if (hourly.length === 0) return { line: '', area: '' };
  const count = hourly.length;

  const points = hourly.map((h, i) => {
    const x = (i / (count - 1)) * SVG_WIDTH;
    const y = SVG_BASELINE_OFFSET - (h.pm25 / maxPm25) * SVG_HEIGHT_SCALE;
    return `${String(x)},${String(y)}`;
  });

  const line = `M${points.join(' L')}`;
  const area = `${line} L${String(SVG_WIDTH)},${String(SVG_BASE_Y)} L0,${String(SVG_BASE_Y)} Z`;
  return { line, area };
}

export function computeWindowRect(
  startIdx: number,
  endIdx: number,
  total: number,
): { x: number; width: number } {
  const divisor = Math.max(1, total - 1);
  const x = (startIdx / divisor) * SVG_WIDTH;
  const width = Math.max(MIN_WINDOW_WIDTH, ((endIdx - startIdx + 1) / divisor) * SVG_WIDTH);
  return { x, width };
}
