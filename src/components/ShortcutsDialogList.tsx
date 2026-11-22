/**
 * @file ShortcutsDialogList.tsx
 * @description Accessible list of keyboard shortcuts with keys and descriptions.
 */

import type React from 'react';

import { KeyboardShortcutHint } from './ui';

export interface ShortcutItem {
  readonly key: string;
  readonly label: string;
  readonly description: string;
}

export const SHORTCUT_ITEMS: readonly ShortcutItem[] = [
  { key: 'T', label: 'Toggle theme', description: 'Switch between Paper and Night mode' },
  { key: '/', label: 'Search location', description: 'Focus city & locality search box' },
  { key: '?', label: 'Shortcuts menu', description: 'Open this keyboard shortcuts dialog' },
  { key: 'Esc', label: 'Close modal', description: 'Dismiss open dialogs or drawers' },
  { key: '← / →', label: 'Timeline scrubber', description: 'Inspect hourly forecast timeline' },
];

export function ShortcutsDialogList(): React.JSX.Element {
  return (
    <div className="space-y-3 py-2">
      {SHORTCUT_ITEMS.map((item) => (
        <div
          key={item.key}
          className="flex items-center justify-between rounded-lg border border-border bg-muted/40 p-2.5 text-card-foreground"
        >
          <div>
            <p className="text-sm font-medium">{item.label}</p>
            <p className="text-xs text-muted-foreground">{item.description}</p>
          </div>
          <KeyboardShortcutHint shortcut={item.key} />
        </div>
      ))}
    </div>
  );
}
