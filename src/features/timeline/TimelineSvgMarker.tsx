/**
 * @file TimelineSvgMarker.tsx
 * @description SVG vertical dashed marker indicator for the scrubbed timeline hour.
 */

import type React from 'react';

import { CHART_BOTTOM } from './timelineChartMath';

export interface TimelineSvgMarkerProps {
  readonly scrubberX: number;
}

export function TimelineSvgMarker({ scrubberX }: TimelineSvgMarkerProps): React.JSX.Element {
  return (
    <g className="select-none pointer-events-none">
      <line
        x1={scrubberX}
        y1="20"
        x2={scrubberX}
        y2={CHART_BOTTOM}
        stroke="#D97706"
        strokeWidth="2"
        strokeDasharray="4 2"
      />
      <circle cx={scrubberX} cy={CHART_BOTTOM} r="4.5" fill="#D97706" />
    </g>
  );
}
