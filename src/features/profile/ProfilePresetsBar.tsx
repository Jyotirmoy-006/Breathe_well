/**
 * @file ProfilePresetsBar.tsx
 * @description Rapid 1-click household profile presets for under 45-second onboarding.
 */

import type React from 'react';

import { PROFILE_PRESETS } from '../../domain/profile/presets';
import type { ProfilePreset } from '../../domain/profile/types';

import { PresetButton } from './PresetButton';

interface PresetsBarProps {
  readonly onSelectPreset: (preset: ProfilePreset) => void;
  readonly activePresetId?: string | undefined;
  readonly className?: string | undefined;
}

const PRESET_ICONS: Record<string, string> = {
  'family-with-kids': '👨‍👩‍👧‍👦',
  'elderly-at-home': '👴',
  'daily-commuter': '🛵',
  'hostel-student': '🎒',
};

/**
 * 1-click preset bar for rapid demographic configuration.
 */
export function ProfilePresetsBar({
  onSelectPreset,
  activePresetId,
  className = '',
}: PresetsBarProps): React.JSX.Element {
  return (
    <div className={`space-y-2 ${className}`}>
      <span className="text-xs font-semibold text-stone-600 dark:text-stone-400 block">
        Quick Presets (1-click setup):
      </span>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {PROFILE_PRESETS.map((preset) => (
          <PresetButton
            key={preset.id}
            preset={preset}
            isSelected={activePresetId === preset.id}
            icon={PRESET_ICONS[preset.id] ?? '👤'}
            onSelect={() => {
              onSelectPreset(preset);
            }}
          />
        ))}
      </div>
    </div>
  );
}
