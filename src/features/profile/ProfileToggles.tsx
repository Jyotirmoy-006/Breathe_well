/**
 * @file ProfileToggles.tsx
 * @description Accessible checkboxes for vulnerable demographics and home equipment.
 */

import type React from 'react';

import { ToggleField } from '../../components/ui/ToggleField';
import type { UserProfile } from '../../domain/profile/types';

export interface ProfileTogglesProps {
  readonly profile: UserProfile;
  readonly onChange: (updated: UserProfile) => void;
}

export function ProfileToggles({ profile, onChange }: ProfileTogglesProps): React.JSX.Element {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
      <ToggleField
        id="profile-children"
        label="Children (<= 12y)"
        checked={profile.children}
        onToggle={(children) => {
          onChange({ ...profile, children });
        }}
      />
      <ToggleField
        id="profile-elderly"
        label="Elderly (>= 60y)"
        checked={profile.elderly}
        onToggle={(elderly) => {
          onChange({ ...profile, elderly });
        }}
      />
      <ToggleField
        id="profile-sensitive"
        label="Sensitive health"
        checked={profile.sensitiveGroup}
        onToggle={(sensitiveGroup) => {
          onChange({ ...profile, sensitiveGroup });
        }}
      />
      <ToggleField
        id="profile-purifier"
        label="HEPA Purifier"
        checked={profile.hasAirPurifier}
        onToggle={(hasAirPurifier) => {
          onChange({ ...profile, hasAirPurifier });
        }}
      />
    </div>
  );
}
