/**
 * @file TimelineSection.tsx
 * @description Numbered section 02 Next 48 hours displaying hourly forecast chart, windows, and scrubber.
 */

'use client';

import type React from 'react';
import { useState } from 'react';

import { TimelineHeader } from './TimelineHeader';
import { TimelineScrubber } from './TimelineScrubber';
import { TimelineSvgChart } from './TimelineSvgChart';
import { TimelineTableView } from './TimelineTableView';
import { TimelineWindowBadges } from './TimelineWindowBadges';
import type { TimelineSectionProps } from './types';

/**
 * Section 02 Next 48 hours analyzing diurnal trends and outdoor activity windows.
 */
export function TimelineSection({
  hourly,
  windows,
  selectedIndex,
  onSelectIndex,
  className = '',
}: TimelineSectionProps): React.JSX.Element {
  const [showTable, setShowTable] = useState(false);

  return (
    <section aria-labelledby="section-next-48-hours" className={`space-y-5 ${className}`}>
      <TimelineHeader
        showTable={showTable}
        onToggleView={() => {
          setShowTable((prev) => !prev);
        }}
      />
      <TimelineWindowBadges windows={windows} />
      {showTable ? (
        <TimelineTableView
          hourly={hourly}
          selectedIndex={selectedIndex}
          onSelectIndex={onSelectIndex}
        />
      ) : (
        <TimelineSvgChart
          hourly={hourly}
          windows={windows}
          selectedIndex={selectedIndex}
          onSelectIndex={onSelectIndex}
        />
      )}
      <TimelineScrubber
        hourly={hourly}
        selectedIndex={selectedIndex}
        onSelectIndex={onSelectIndex}
      />
    </section>
  );
}
