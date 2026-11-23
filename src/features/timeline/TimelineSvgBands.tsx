/**
 * @file TimelineSvgBands.tsx
 * @description SVG highlight rectangles for recommended outdoor and avoid windows.
 */

import type React from 'react';

import { CHART_BOTTOM } from './timelineChartMath';

export interface TimelineSvgBandsProps {
  readonly bestRect: { readonly x: number; readonly width: number };
  readonly avoidRect: { readonly x: number; readonly width: number };
}

interface BandProps {
  readonly rect: { readonly x: number; readonly width: number };
  readonly height: number;
}

function BestBand({ rect, height }: BandProps): React.JSX.Element {
  return (
    <g>
      <rect
        x={rect.x}
        y="20"
        width={rect.width}
        height={height}
        rx="4"
        className="fill-emerald-500/15 dark:fill-emerald-400/20"
      />
      <text
        x={rect.x + 6}
        y="32"
        className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-bold select-none"
      >
        ✓ Best Window
      </text>
    </g>
  );
}

function AvoidBand({ rect, height }: BandProps): React.JSX.Element {
  return (
    <g>
      <rect
        x={rect.x}
        y="20"
        width={rect.width}
        height={height}
        rx="4"
        className="fill-rose-500/15 dark:fill-rose-400/20"
      />
      <text
        x={rect.x + 6}
        y="32"
        className="fill-rose-700 dark:fill-rose-400 text-[10px] font-bold select-none"
      >
        ⚠ Avoid
      </text>
    </g>
  );
}

export function TimelineSvgBands({
  bestRect,
  avoidRect,
}: TimelineSvgBandsProps): React.JSX.Element {
  const bandHeight = CHART_BOTTOM - 20;

  return (
    <>
      <BestBand rect={bestRect} height={bandHeight} />
      <AvoidBand rect={avoidRect} height={bandHeight} />
    </>
  );
}
