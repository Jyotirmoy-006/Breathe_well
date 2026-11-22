/**
 * @file TimelineHeader.tsx
 * @description Header for Section 02 Next 48 hours with table/chart toggle button.
 */

import type React from 'react';

import { Button, ChartBarIcon, TableIcon } from '@/components/ui';

export interface TimelineHeaderProps {
  readonly showTable: boolean;
  readonly onToggleView: () => void;
}

export function TimelineHeader({
  showTable,
  onToggleView,
}: TimelineHeaderProps): React.JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-300 dark:border-stone-800 pb-3">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-bold text-primary tracking-wider uppercase">
          02
        </span>
        <h2 id="section-next-48-hours" className="text-xl sm:text-2xl font-bold font-serif">
          Next 48 hours
        </h2>
      </div>

      <Button variant="outline" size="sm" onClick={onToggleView} aria-expanded={showTable}>
        {showTable ? (
          <span className="inline-flex items-center gap-1">
            <ChartBarIcon className="h-3.5 w-3.5" />
            View chart
          </span>
        ) : (
          <span className="inline-flex items-center gap-1">
            <TableIcon className="h-3.5 w-3.5" />
            View as table
          </span>
        )}
      </Button>
    </div>
  );
}
