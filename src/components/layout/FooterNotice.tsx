/**
 * @file FooterNotice.tsx
 * @description Privacy statement and version label.
 */

import type React from 'react';

export function FooterNotice(): React.JSX.Element {
  return (
    <div className="border-t border-border pt-4 flex flex-wrap items-center justify-between gap-2 text-[11px]">
      <p>
        Privacy Notice: Zero personally identifiable information collected. Geolocation coordinates
        truncated to 2 decimals (~1.1 km resolution).
      </p>
      <span className="font-mono text-muted-foreground">v0.1.0</span>
    </div>
  );
}
