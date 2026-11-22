/**
 * @file HeaderControls.tsx
 * @description Theme switcher and keyboard shortcuts button group.
 */

import type React from 'react';

import { KeyboardShortcuts } from '@/components/KeyboardShortcuts';
import { useTheme } from '@/components/theme/ThemeContext';
import { KeyboardShortcutHint, MoonIcon, SunIcon } from '@/components/ui';

export function HeaderControls(): React.JSX.Element {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'paper' ? 'Night' : 'Paper'} theme (Press T)`}
        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white/70 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-200 dark:border-stone-700 dark:bg-stone-800/70 dark:text-stone-200 dark:hover:bg-stone-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span aria-hidden="true">{theme === 'paper' ? <MoonIcon /> : <SunIcon />}</span>
        <span className="hidden md:inline">{theme === 'paper' ? 'Night' : 'Paper'}</span>
        <KeyboardShortcutHint shortcut="T" />
      </button>

      <KeyboardShortcuts />
    </div>
  );
}
