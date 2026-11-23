/**
 * @file TimelineSection.tsx
 * @description Numbered section 02 Next 48 hours displaying hourly forecast chart, windows, and scrubber.
 */

'use client';

import type React from 'react';
import { useState } from 'react';

import type { TimelineWindows } from '@/domain/planner/types';

import { TimelineHeader } from './TimelineHeader';
import { TimelineScrubber } from './TimelineScrubber';
import { TimelineSvgChart } from './TimelineSvgChart';
import { TimelineTableView } from './TimelineTableView';
import { TimelineWindowBadges } from './TimelineWindowBadges';
import type { TimelineHour, TimelineSectionProps } from './types';

interface ForecastViewProps {
  readonly showTable: boolean;
  readonly hourly: readonly TimelineHour[];
  readonly windows: TimelineWindows;
  readonly selectedIndex: number;
  readonly onSelectIndex: (idx: number) => void;
}

function TimelineForecastView({
  showTable,
  hourly,
  windows,
  selectedIndex,
  onSelectIndex,
}: ForecastViewProps): React.JSX.Element {
  if (showTable) {
    return (
      <TimelineTableView
        hourly={hourly}
        selectedIndex={selectedIndex}
        onSelectIndex={onSelectIndex}
      />
    );
  }
  return (
    <TimelineSvgChart
      hourly={hourly}
      windows={windows}
      selectedIndex={selectedIndex}
      onSelectIndex={onSelectIndex}
    />
  );
}

/**
 * Section 02 Next 48 hours analyzing diurnal trends and outdoor activity windows.
 */
export function TimelineSection({
  hourly,
  windows,
  selectedIndex,
  onSelectIndex,
  locationName,
  className = '',
}: TimelineSectionProps): React.JSX.Element {
  const [showTable, setShowTable] = useState(false);

  return (
    <section aria-labelledby="section-next-48-hours" className={`space-y-5 ${className}`}>
      <TimelineHeader
        showTable={showTable}
        locationName={locationName}
        onToggleView={() => {
          setShowTable((prev) => !prev);
        }}
      />
      <TimelineWindowBadges windows={windows} />
      <TimelineForecastView
        showTable={showTable}
        hourly={hourly}
        windows={windows}
        selectedIndex={selectedIndex}
        onSelectIndex={onSelectIndex}
      />
      <TimelineScrubber
        hourly={hourly}
        selectedIndex={selectedIndex}
        onSelectIndex={onSelectIndex}
      />
    </section>
  );
}
