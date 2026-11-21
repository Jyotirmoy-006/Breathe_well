/**
 * @file SkylineHaze.tsx
 * @description Layered SVG city skyline interpolating haze opacity (0.10 to 0.85) and color tint with PM2.5.
 */

import type React from 'react';

import { SkylineSvgLayers } from './SkylineSvgLayers';

interface SkylineHazeProps {
  readonly pm25: number;
  readonly className?: string;
}

function calculateHazeProperties(pm25: number): { opacity: number; tint: string } {
  if (pm25 <= 30) {
    return { opacity: 0.1, tint: 'rgba(210, 230, 245, 0.25)' };
  }
  if (pm25 <= 60) {
    return { opacity: 0.22, tint: 'rgba(220, 228, 218, 0.35)' };
  }
  if (pm25 <= 120) {
    return { opacity: 0.42, tint: 'rgba(225, 215, 185, 0.55)' };
  }
  if (pm25 <= 250) {
    return { opacity: 0.68, tint: 'rgba(200, 175, 145, 0.75)' };
  }
  return { opacity: 0.85, tint: 'rgba(170, 140, 120, 0.88)' };
}

/**
 * 4-layer parallax skyline rendering distant ridges, monuments, skyscrapers, and trees.
 */
export function SkylineHaze({ pm25, className = '' }: SkylineHazeProps): React.JSX.Element {
  const { opacity, tint } = calculateHazeProperties(pm25);

  return (
    <div
      role="img"
      className={`relative w-full h-48 sm:h-64 overflow-hidden rounded-2xl border border-stone-300 dark:border-stone-800 bg-linear-to-b from-sky-100 via-amber-50 to-stone-200 dark:from-slate-900 dark:via-stone-900 dark:to-stone-950 transition-colors duration-500 ${className}`}
      aria-label={`City skyline showing visual smog representation for PM2.5 of ${String(pm25)} micrograms per cubic meter`}
    >
      <SkylineSvgLayers />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700 ease-out"
        style={{ backgroundColor: tint, opacity }}
      />
    </div>
  );
}
