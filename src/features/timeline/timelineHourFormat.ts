/**
 * @file timelineHourFormat.ts
 * @description Formats ISO timestamps or numeric hour integers into localized 12-hour AM/PM format.
 */

export function formatHour12(val: string | number): string {
  if (typeof val === 'number') {
    const period = val >= 12 ? 'PM' : 'AM';
    const hour12 = val % 12 === 0 ? 12 : val % 12;
    return `${String(hour12).padStart(2, '0')}:00 ${period}`;
  }

  const date = new Date(val);
  if (!Number.isNaN(date.getTime())) {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }

  return val;
}
