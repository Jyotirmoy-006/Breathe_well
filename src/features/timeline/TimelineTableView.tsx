/**
 * @file TimelineTableView.tsx
 * @description Accessible tabular presentation of 48-hour forecast points for screen readers.
 */

import type React from 'react';

import { TimelineTableHeader } from './TimelineTableHeader';
import { TimelineTableRow } from './TimelineTableRow';
import type { TimelineHour } from './types';

interface TableViewProps {
  readonly hourly: readonly TimelineHour[];
  readonly selectedIndex: number;
  readonly onSelectIndex: (idx: number) => void;
}

/**
 * Accessible tabular view of forecast points with row selection capability.
 */
export function TimelineTableView({
  hourly,
  selectedIndex,
  onSelectIndex,
}: TableViewProps): React.JSX.Element {
  return (
    <div className="overflow-x-auto max-h-80 rounded-xl border border-stone-300 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80">
      <table className="w-full text-left text-xs sm:text-sm">
        <caption className="sr-only">48-Hour Hourly Air Quality Forecast Data</caption>
        <TimelineTableHeader />
        <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
          {hourly.map((point, idx) => (
            <TimelineTableRow
              key={point.hourIso}
              point={point}
              isSelected={idx === selectedIndex}
              onSelect={() => {
                onSelectIndex(idx);
              }}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
