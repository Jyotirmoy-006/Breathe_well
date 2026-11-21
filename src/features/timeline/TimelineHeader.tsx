/**
 * @file TimelineHeader.tsx
 * @description Header for Section 02 Next 48 hours with table/chart toggle button.
 */

import type React from 'react';

import { Button } from '../../components/ui/Button';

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
        <span className="font-mono text-xs font-bold text-[#1A5341] dark:text-[#2DD4BF] tracking-wider uppercase">
          02
        </span>
        <h2 id="section-next-48-hours" className="text-xl sm:text-2xl font-bold font-serif">
          Next 48 hours
        </h2>
      </div>

      <Button variant="outline" size="sm" onClick={onToggleView} aria-expanded={showTable}>
        {showTable ? '📊 View chart' : '📋 View as table'}
      </Button>
    </div>
  );
}
