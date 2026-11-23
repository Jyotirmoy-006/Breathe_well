/**
 * @file timelineHourFormat.ts
 * @description Formats ISO timestamps or numeric hour integers into localized 12-hour AM/PM format.
 */

function parseDateSafely(val: string): Date | null {
  const normalized = val.includes('T') && val.length === 16 ? `${val}:00` : val;
  const d = new Date(normalized);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatHour12(val: string | number): string {
  if (typeof val === 'number') {
    const period = val >= 12 ? 'PM' : 'AM';
    const hour12 = val % 12 === 0 ? 12 : val % 12;
    return `${String(hour12).padStart(2, '0')}:00 ${period}`;
  }

  const date = parseDateSafely(val);
  if (date) {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }

  return val;
}

export function formatWindowRange(start: string | number, end: string | number): string {
  const startDate = typeof start === 'string' ? parseDateSafely(start) : null;
  const startStr = formatHour12(start);
  const endStr = formatHour12(end);

  if (startDate) {
    const dayName = startDate.toLocaleDateString('en-US', { weekday: 'short' });
    return `${dayName}, ${startStr} – ${endStr}`;
  }

  return `${startStr} – ${endStr}`;
}
