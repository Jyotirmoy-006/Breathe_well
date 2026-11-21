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
          className="flex items-center justify-between rounded-lg border border-stone-200 bg-white/50 p-2.5 dark:border-stone-800 dark:bg-stone-900/50"
        >
          <div>
            <p className="text-sm font-medium">{item.label}</p>
            <p className="text-xs text-stone-600 dark:text-stone-400">{item.description}</p>
          </div>
          <KeyboardShortcutHint shortcut={item.key} />
        </div>
      ))}
    </div>
  );
}
