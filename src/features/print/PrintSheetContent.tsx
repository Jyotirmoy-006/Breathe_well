/**
 * @file PrintSheetContent.tsx
 * @description Printable 1-page high-contrast black-and-white cheat-sheet.
 */

import type React from 'react';

import { PrintSafeguardsSection } from './PrintSafeguardsSection';
import { PrintScheduleSection } from './PrintScheduleSection';
import type { FamilyPlanPrintData } from './types';

export interface PrintSheetContentProps {
  readonly data: FamilyPlanPrintData;
}

export function PrintSheetContent({ data }: PrintSheetContentProps): React.JSX.Element {
  return (
    <div className="print-only hidden print:block p-6 border-2 border-black bg-white text-black text-xs font-sans space-y-4 page-break-avoid">
      <div className="border-b-2 border-black pb-2 flex justify-between items-end">
        <div>
          <h2 className="text-xl font-bold font-serif tracking-tight">
            SaafSaans (साफ़ साँस) — Family Air Plan
          </h2>
          <p className="text-[11px] font-mono">
            Location: <strong>{data.locationName}</strong> | AQI: <strong>{data.aqi}</strong> (
            {data.cpcbCategory}) | PM2.5: <strong>{data.pm25} µg/m³</strong>
          </p>
        </div>
        <span className="text-[10px] font-mono">{data.generatedDate}</span>
      </div>

      <PrintScheduleSection />
      <PrintSafeguardsSection />

      <div className="border-t border-black pt-2 text-[10px] italic">
        Emergency Note: If experiencing breathlessness, severe wheezing, chest tight discomfort, or
        blue lips/fingertips, immediately seek emergency clinical care.
      </div>
    </div>
  );
}
