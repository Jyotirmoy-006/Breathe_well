/**
 * @file TimelineSvgBands.tsx
 * @description SVG highlight rectangles for recommended outdoor and avoid windows.
 */

import type React from 'react';

export interface TimelineSvgBandsProps {
  readonly bestRect: { readonly x: number; readonly width: number };
  readonly avoidRect: { readonly x: number; readonly width: number };
}

export function TimelineSvgBands({
  bestRect,
  avoidRect,
}: TimelineSvgBandsProps): React.JSX.Element {
  return (
    <>
      <rect
        x={bestRect.x}
        y="10"
        width={bestRect.width}
        height="180"
        className="fill-emerald-500/15 dark:fill-emerald-400/20"
      />
      <rect
        x={avoidRect.x}
        y="10"
        width={avoidRect.width}
        height="180"
        className="fill-rose-500/15 dark:fill-rose-400/20"
      />
    </>
  );
}
