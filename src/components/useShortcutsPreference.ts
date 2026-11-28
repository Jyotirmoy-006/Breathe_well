/**
 * @file useShortcutsPreference.ts
 * @description Hook managing persistent WCAG 2.1.4 single-key shortcuts preference.
 */

'use client';

import { useState } from 'react';

const SHORTCUTS_ENABLED_KEY = 'respireiq_shortcuts_enabled';

export function useShortcutsPreference(): readonly [boolean, (val: boolean) => void] {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(SHORTCUTS_ENABLED_KEY) !== 'false';
    }
    return true;
  });

  const update = (val: boolean): void => {
    setEnabled(val);
    if (typeof window !== 'undefined') {
      localStorage.setItem(SHORTCUTS_ENABLED_KEY, String(val));
    }
  };

  return [enabled, update] as const;
}
