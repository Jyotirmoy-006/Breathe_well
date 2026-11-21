/**
 * @file ProfileSection.tsx
 * @description Numbered section 03 Your household offering 1-click presets and tailored custom settings.
 */

'use client';

import type React from 'react';
import { useState } from 'react';

import { ProfileCustomForm } from './ProfileCustomForm';
import { ProfileHeader } from './ProfileHeader';
import { ProfilePresetsBar } from './ProfilePresetsBar';
import { ProfileSummaryBadge } from './ProfileSummaryBadge';
import type { ProfileSectionProps } from './types';

/**
 * Section 03 Your household configuring family demographics and dwelling traits.
 */
export function ProfileSection({
  profile,
  onProfileChange,
  activePresetId,
  className = '',
}: ProfileSectionProps): React.JSX.Element {
  const [showCustom, setShowCustom] = useState(false);

  return (
    <section aria-labelledby="section-your-household" className={`space-y-4 ${className}`}>
      <ProfileHeader
        showCustom={showCustom}
        onToggleCustom={() => {
          setShowCustom((prev) => !prev);
        }}
      />
      <ProfilePresetsBar
        onSelectPreset={(preset) => {
          onProfileChange(preset.profile);
        }}
        activePresetId={activePresetId}
      />
      <ProfileSummaryBadge profile={profile} />
      {showCustom && <ProfileCustomForm profile={profile} onChange={onProfileChange} />}
    </section>
  );
}
