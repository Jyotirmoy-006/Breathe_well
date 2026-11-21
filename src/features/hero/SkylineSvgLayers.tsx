/**
 * @file SkylineSvgLayers.tsx
 * @description SVG path layers rendering distant ridges, monuments, skyscrapers, and trees.
 */

import type React from 'react';

export function SkylineSvgLayers(): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 1000 300"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Layer 1: Distant Aravali ridge contour */}
      <path
        d="M0,230 Q120,180 280,210 T560,195 T840,215 L1000,200 L1000,300 L0,300 Z"
        className="fill-stone-300/60 dark:fill-stone-800/60 transition-colors"
      />

      {/* Layer 2: Mid-city monuments & landmarks (India Gate arch, Red Fort crenellations) */}
      <path
        d="M0,250 L60,250 L60,210 L80,210 L80,250 L140,250 L140,190 L170,170 L200,190 L200,250 L320,250 L340,180 L360,180 L380,250 L470,250 L470,160 L500,160 L500,250 L650,250 L670,150 L710,150 L730,250 L850,250 L870,175 L910,175 L930,250 L1000,250 L1000,300 L0,300 Z"
        className="fill-stone-400/70 dark:fill-stone-700/70 transition-colors"
      />

      {/* Layer 3: Modern urban high-rises and towers */}
      <path
        d="M0,270 L100,270 L100,130 L130,130 L130,270 L220,270 L220,110 L250,110 L250,270 L400,270 L400,90 L440,90 L440,270 L550,270 L550,140 L590,140 L590,270 L750,270 L750,80 L790,80 L790,270 L920,270 L920,120 L960,120 L960,270 L1000,270 L1000,300 L0,300 Z"
        className="fill-stone-500/80 dark:fill-stone-600/80 transition-colors"
      />

      {/* Layer 4: Foreground neem/peepal tree canopy and immediate rooftops */}
      <path
        d="M0,285 Q50,255 100,285 T200,285 Q260,245 320,285 T440,285 Q500,240 560,285 T680,285 Q750,235 820,285 T940,285 Q970,260 1000,285 L1000,300 L0,300 Z"
        className="fill-stone-700 dark:fill-stone-500 transition-colors"
      />
    </svg>
  );
}
