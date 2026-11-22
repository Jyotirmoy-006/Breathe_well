/**
 * @file PrintScreenBar.tsx
 * @description Screen trigger card prompting user to print their family smog plan.
 */

import type React from 'react';

import { Button, PrinterIcon } from '@/components/ui';

export interface PrintScreenBarProps {
  readonly onPrint: () => void;
}

export function PrintScreenBar({ onPrint }: PrintScreenBarProps): React.JSX.Element {
  return (
    <div className="no-print flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-stone-300 dark:border-stone-800 bg-stone-100/80 dark:bg-stone-900/80">
      <div>
        <h3 className="text-sm sm:text-base font-bold font-serif">
          One-Page Family Air Plan (Printable Cheat-Sheet)
        </h3>
        <p className="text-xs text-stone-600 dark:text-stone-400">
          Keep an emergency one-page physical guide on your refrigerator door or community
          noticeboard.
        </p>
      </div>
      <Button
        variant="primary"
        size="md"
        onClick={onPrint}
        className="print-include flex items-center gap-1.5"
      >
        <PrinterIcon className="h-4 w-4" />
        Print Family Plan
      </Button>
    </div>
  );
}
