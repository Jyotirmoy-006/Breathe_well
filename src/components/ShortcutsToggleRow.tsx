/**
 * @file ShortcutsToggleRow.tsx
 * @description Accessible switch component for WCAG 2.1.4 single-key shortcut toggle.
 */

'use client';

import type React from 'react';

export interface ShortcutsToggleRowProps {
  readonly enabled: boolean;
  readonly onToggle: (checked: boolean) => void;
}

export function ShortcutsToggleRow({
  enabled,
  onToggle,
}: ShortcutsToggleRowProps): React.JSX.Element {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-muted/60 p-3 mb-3">
      <div>
        <label
          htmlFor="wcag-shortcuts-toggle"
          className="text-sm font-semibold text-card-foreground cursor-pointer"
        >
          Enable single-key shortcuts
        </label>
        <p className="text-xs text-muted-foreground">
          WCAG 2.1.4: Turn off single-key character commands (? / T).
        </p>
      </div>
      <input
        id="wcag-shortcuts-toggle"
        type="checkbox"
        role="switch"
        aria-checked={enabled}
        checked={enabled}
        onChange={(e) => {
          onToggle(e.target.checked);
        }}
        className="h-5 w-9 cursor-pointer accent-primary"
      />
    </div>
  );
}
