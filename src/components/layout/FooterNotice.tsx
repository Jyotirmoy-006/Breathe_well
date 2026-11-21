/**
 * @file FooterNotice.tsx
 * @description Privacy statement and version label.
 */

import type React from 'react';

export function FooterNotice(): React.JSX.Element {
  return (
    <div className="border-t border-stone-200 dark:border-stone-800 pt-4 flex flex-wrap items-center justify-between gap-2 text-[11px]">
      <p>
        Privacy Notice: Zero personally identifiable information collected. Geolocation coordinates
        truncated to 2 decimals (~1.1 km resolution).
      </p>
      <span className="font-mono text-stone-600 dark:text-stone-400">v0.1.0</span>
    </div>
  );
}
