/**
 * @file TimelineSvgMarker.tsx
 * @description SVG vertical dashed marker indicator for the scrubbed timeline hour.
 */

import type React from 'react';

export interface TimelineSvgMarkerProps {
  readonly scrubberX: number;
}

export function TimelineSvgMarker({ scrubberX }: TimelineSvgMarkerProps): React.JSX.Element {
  return (
    <>
      <line
        x1={scrubberX}
        y1="10"
        x2={scrubberX}
        y2="190"
        stroke="#D97706"
        strokeWidth="2"
        strokeDasharray="4 2"
      />
      <circle cx={scrubberX} cy="185" r="4.5" fill="#D97706" />
    </>
  );
}
