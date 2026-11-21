/**
 * @file PrintFamilyPlan.tsx
 * @description High-contrast 1-page printable emergency cheat-sheet with emergency contact blank lines.
 */

'use client';

import type React from 'react';

import { PrintScreenBar } from './PrintScreenBar';
import { PrintSheetContent } from './PrintSheetContent';
import type { PrintFamilyPlanProps } from './types';

function handlePrint(): void {
  if (typeof window !== 'undefined') {
    window.print();
  }
}

/**
 * Printable 1-page family emergency air defense cheat-sheet for home display.
 */
export function PrintFamilyPlan({ data, className = '' }: PrintFamilyPlanProps): React.JSX.Element {
  return (
    <div className={`space-y-4 ${className}`}>
      <PrintScreenBar onPrint={handlePrint} />
      <PrintSheetContent data={data} />
    </div>
  );
}
