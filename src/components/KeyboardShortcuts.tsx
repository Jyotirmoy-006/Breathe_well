/**
 * @file KeyboardShortcuts.tsx
 * @description Global keyboard shortcuts overlay and listener for SaafSaans.
 */

'use client';

import type React from 'react';
import { useState } from 'react';

import { ShortcutsDialogList } from './ShortcutsDialogList';
import { ShortcutsToggleRow } from './ShortcutsToggleRow';
import { useTheme } from './theme/ThemeContext';
import { KeyboardIcon, KeyboardShortcutHint, ModalDrawer } from './ui';
import { useGlobalShortcutsListener } from './useGlobalShortcutsListener';
import { useShortcutsPreference } from './useShortcutsPreference';

interface ShortcutsTriggerProps {
  readonly onOpen: () => void;
}

function ShortcutsTrigger({ onOpen }: ShortcutsTriggerProps): React.JSX.Element {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Open keyboard shortcuts"
      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs text-stone-700 hover:bg-stone-200 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <span aria-hidden="true">
        <KeyboardIcon />
      </span>
      <span className="hidden sm:inline">Shortcuts</span>
      <KeyboardShortcutHint shortcut="?" />
    </button>
  );
}

/**
 * Global keyboard shortcuts listener and modal dialog.
 */
export function KeyboardShortcuts(): React.JSX.Element {
  const { toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [shortcutsEnabled, setShortcutsEnabled] = useShortcutsPreference();

  useGlobalShortcutsListener(
    toggleTheme,
    () => {
      setIsOpen((prev) => !prev);
    },
    shortcutsEnabled,
  );

  return (
    <>
      <ShortcutsTrigger
        onOpen={() => {
          setIsOpen(true);
        }}
      />

      <ModalDrawer
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        title="Keyboard Shortcuts"
        description="Navigate SaafSaans rapidly using accessible key commands."
        mode="modal"
      >
        <ShortcutsToggleRow enabled={shortcutsEnabled} onToggle={setShortcutsEnabled} />
        <ShortcutsDialogList />
      </ModalDrawer>
    </>
  );
}
