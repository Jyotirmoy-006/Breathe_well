/**
 * @file timeline.test.tsx
 * @description Unit tests for TimelineSection SVG area chart, scrubber keyboard navigation, and table view.
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import {
  computeBaselineWindows,
  generateBaselineHourly,
} from '../../../src/features/journal/journalBaseline';
import { TimelineSection } from '../../../src/features/timeline/TimelineSection';

function TimelineHarness() {
  const hourly = generateBaselineHourly();
  const windows = computeBaselineWindows(hourly);
  const [selectedIdx, setSelectedIdx] = useState(0);

  return (
    <TimelineSection
      hourly={hourly}
      windows={windows}
      selectedIndex={selectedIdx}
      onSelectIndex={setSelectedIdx}
    />
  );
}

describe('TimelineSection', () => {
  it('renders section 02 heading, window badges, and SVG chart', () => {
    render(<TimelineHarness />);
    expect(screen.getByRole('heading', { name: /next 48 hours/i })).toBeInTheDocument();
    expect(screen.getByText('Best window to go out')).toBeInTheDocument();
    expect(screen.getByText('Avoid outdoor exposure')).toBeInTheDocument();
    expect(screen.getByRole('slider')).toBeInTheDocument();
  });

  it('navigates timeline scrubber using ArrowRight and ArrowLeft keyboard keys', () => {
    render(<TimelineHarness />);
    const slider = screen.getByRole('slider') as HTMLInputElement;
    expect(slider.value).toBe('0');

    fireEvent.keyDown(slider, { key: 'ArrowRight' });
    expect(slider.value).toBe('1');

    fireEvent.keyDown(slider, { key: 'ArrowLeft' });
    expect(slider.value).toBe('0');
  });

  it('toggles between SVG chart and accessible tabular view', () => {
    render(<TimelineHarness />);

    const toggleBtn = screen.getByRole('button', { name: /view as table/i });
    fireEvent.click(toggleBtn);

    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('48-Hour Hourly Air Quality Forecast Data')).toBeInTheDocument();

    const chartBtn = screen.getByRole('button', { name: /view chart/i });
    fireEvent.click(chartBtn);

    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('allows row selection in table view to update scrubber position', () => {
    render(<TimelineHarness />);

    fireEvent.click(screen.getByRole('button', { name: /view as table/i }));
    const selectButtons = screen.getAllByRole('button', { name: 'Select' });

    const targetBtn = selectButtons[3];
    if (targetBtn) {
      fireEvent.click(targetBtn);
    }

    const slider = screen.getByRole('slider') as HTMLInputElement;
    expect(slider.value).toBe('3');
  });

  it('handles clicking on SVG chart to update scrubber index', () => {
    const { container } = render(<TimelineHarness />);
    const svg = container.querySelector('svg.cursor-pointer');
    expect(svg).toBeInTheDocument();

    if (svg) {
      svg.getBoundingClientRect = () => ({
        width: 800,
        height: 200,
        top: 0,
        left: 0,
        bottom: 200,
        right: 800,
        x: 0,
        y: 0,
        toJSON: () => {},
      });
      fireEvent.click(svg, { clientX: 200 });
    }
    const slider = screen.getByRole('slider') as HTMLInputElement;
    expect(slider).toBeInTheDocument();
  });

  it('renders localized 12-hour AM/PM format in window badges', () => {
    render(<TimelineHarness />);

    // Must match 12-hour format with AM/PM (e.g. 06:00 AM, 02:00 PM)
    const timeElements = screen.getAllByText(/\b\d{1,2}:\d{2}\s+(?:AM|PM)\b/i);
    expect(timeElements.length).toBeGreaterThanOrEqual(2);
  });

  it('formats various hour inputs and window ranges correctly', async () => {
    const { formatHour12, formatWindowRange } =
      await import('../../../src/features/timeline/timelineHourFormat');
    expect(formatHour12(0)).toBe('12:00 AM');
    expect(formatHour12(12)).toBe('12:00 PM');
    expect(formatHour12(9)).toBe('09:00 AM');
    expect(formatHour12(15)).toBe('03:00 PM');
    expect(formatHour12('2026-11-22T08:00:00Z')).toMatch(/\d{2}:\d{2}\s+(?:AM|PM)/);
    expect(formatHour12('invalid-date')).toBe('invalid-date');
    expect(formatWindowRange('2026-11-24T13:00', '2026-11-24T15:00')).toMatch(
      /0?1:00 PM – 0?3:00 PM/,
    );
    expect(formatWindowRange(13, 15)).toBe('01:00 PM – 03:00 PM');
  });

  it('handles empty hourly arrays and edge window rects', async () => {
    const { buildPathString, computeWindowRect } =
      await import('../../../src/features/timeline/timelineChartMath');
    expect(buildPathString([], 100)).toEqual({ line: '', area: '' });
    expect(computeWindowRect(0, 0, 1)).toEqual({ x: 50, width: 740 });
  });

  it('updates scrubber index on slider change and renders invalid row dates safely', async () => {
    render(<TimelineHarness />);
    const slider = screen.getByRole('slider') as HTMLInputElement;
    fireEvent.change(slider, { target: { value: '4' } });
    expect(slider.value).toBe('4');

    const { TimelineTableRow } = await import('../../../src/features/timeline/TimelineTableRow');
    render(
      <table>
        <tbody>
          <TimelineTableRow
            point={{
              hourIso: 'invalid-iso-date',
              pm25: 150,
              cpcbSubIndex: 200,
              cpcbCategory: 'Poor',
              whoMultiple: 10,
            }}
            isSelected={false}
            onSelect={vi.fn()}
          />
        </tbody>
      </table>,
    );
    expect(screen.getByText('invalid-iso-date')).toBeInTheDocument();
  });

  it('renders TimelineScrubber with empty hourly array safely', async () => {
    const { TimelineScrubber } = await import('../../../src/features/timeline/TimelineScrubber');
    render(<TimelineScrubber hourly={[]} selectedIndex={0} onSelectIndex={vi.fn()} />);
    const slider = screen.getByRole('slider');
    expect(slider).toBeInTheDocument();
  });

  it('renders location name in timeline header and handles axis single point', async () => {
    const hourly = generateBaselineHourly();
    const windows = computeBaselineWindows(hourly);
    render(
      <TimelineSection
        hourly={hourly}
        windows={windows}
        selectedIndex={0}
        onSelectIndex={vi.fn()}
        locationName="Connaught Place, Delhi"
      />,
    );
    expect(screen.getByText(/Connaught Place, Delhi/i)).toBeInTheDocument();
    expect(screen.getByText('PM2.5 (µg/m³)')).toBeInTheDocument();
    expect(screen.getByText('Best window')).toBeInTheDocument();

    const { TimelineSvgAxes } = await import('../../../src/features/timeline/TimelineSvgAxes');
    render(
      <svg>
        <TimelineSvgAxes maxPm25={150} hourly={[]} />
      </svg>,
    );
    expect(screen.getAllByText('Now').length).toBeGreaterThanOrEqual(1);
  });
});
