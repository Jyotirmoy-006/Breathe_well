/**
 * @file TimelineTableHeader.tsx
 * @description Accessible table head for 48-hour forecast tabular view.
 */

import type React from 'react';

export function TimelineTableHeader(): React.JSX.Element {
  return (
    <thead className="sticky top-0 bg-stone-100 dark:bg-stone-800 border-b border-stone-300 dark:border-stone-700">
      <tr>
        <th scope="col" className="px-3 py-2 font-semibold">
          Time
        </th>
        <th scope="col" className="px-3 py-2 font-semibold">
          PM2.5 (µg/m³)
        </th>
        <th scope="col" className="px-3 py-2 font-semibold">
          CPCB AQI
        </th>
        <th scope="col" className="px-3 py-2 font-semibold">
          Category
        </th>
        <th scope="col" className="px-3 py-2 font-semibold">
          Action
        </th>
      </tr>
    </thead>
  );
}
