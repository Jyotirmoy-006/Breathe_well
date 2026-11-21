/**
 * @file TimelineTableRow.tsx
 * @description Accessible row for the 48-hour tabular forecast representation.
 */

import type React from 'react';

import { Badge } from '../../components/ui/Badge';

import type { TimelineHour } from './types';

export interface TimelineTableRowProps {
  readonly point: TimelineHour;
  readonly isSelected: boolean;
  readonly onSelect: () => void;
}

function formatRowTime(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleString([], {
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return iso;
  }
}

export function TimelineTableRow({
  point,
  isSelected,
  onSelect,
}: TimelineTableRowProps): React.JSX.Element {
  return (
    <tr
      className={
        isSelected
          ? 'bg-[#1A5341]/10 dark:bg-[#2DD4BF]/20 font-medium'
          : 'hover:bg-stone-100/50 dark:hover:bg-stone-800/50'
      }
    >
      <td className="px-3 py-2 font-mono">{formatRowTime(point.hourIso)}</td>
      <td className="px-3 py-2 font-mono">{point.pm25}</td>
      <td className="px-3 py-2 font-mono">{point.cpcbSubIndex}</td>
      <td className="px-3 py-2">
        <Badge variant={point.cpcbCategory} size="sm">
          {point.cpcbCategory}
        </Badge>
      </td>
      <td className="px-3 py-2">
        <button
          type="button"
          onClick={onSelect}
          className="min-h-[32px] px-2 py-1 rounded text-xs underline text-[#1A5341] dark:text-[#2DD4BF] cursor-pointer"
        >
          Select
        </button>
      </td>
    </tr>
  );
}
