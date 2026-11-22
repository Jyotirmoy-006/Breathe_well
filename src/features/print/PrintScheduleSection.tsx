/**
 * @file PrintScheduleSection.tsx
 * @description Printed cheat-sheet daily exposure schedule section.
 */

import type React from 'react';

export function PrintScheduleSection(): React.JSX.Element {
  return (
    <div className="space-y-1">
      <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5">
        1. Daily Exposure Routine
      </h2>
      <div className="grid grid-cols-2 gap-2 text-[11px]">
        <div>
          <strong>Morning (06:00 AM – 09:00 AM):</strong> Keep windows sealed; avoid morning
          jogs/outdoor yoga.
        </div>
        <div>
          <strong>Commute Hours:</strong> Wear fitted N95 mask; seal car AC on internal
          recirculation.
        </div>
        <div>
          <strong>Midday (11:00 AM – 03:00 PM):</strong> Optimal outdoor window if sunlight breaks
          surface inversion.
        </div>
        <div>
          <strong>Night (08:00 PM – 06:00 AM):</strong> Run HEPA filter on quiet/sleep mode in
          closed bedrooms.
        </div>
      </div>
    </div>
  );
}
