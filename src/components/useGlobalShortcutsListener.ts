/**
 * @file useGlobalShortcutsListener.ts
 * @description Hook managing window keyboard shortcuts event listeners for T, /, and ?.
 */

'use client';

import { useEffect } from 'react';

function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
}

export function useGlobalShortcutsListener(
  toggleTheme: () => void,
  onOpenShortcuts: () => void,
  enabled = true,
): void {
  useEffect(() => {
    if (!enabled) return;

    function handleKeyDown(event: KeyboardEvent): void {
      if (isEditableTarget(event.target)) return;

      if (event.key === 't' || event.key === 'T') {
        event.preventDefault();
        toggleTheme();
      } else if (event.key === '/') {
        event.preventDefault();
        document.getElementById('location-search-input')?.focus();
      } else if (event.key === '?') {
        event.preventDefault();
        onOpenShortcuts();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [toggleTheme, onOpenShortcuts, enabled]);
}
