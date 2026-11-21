/**
 * @file ProfileCustomForm.tsx
 * @description Accessible form controls for granular household demographic and dwelling adjustments.
 */

import type React from 'react';

import type { UserProfile } from '../../domain/profile/types';

import { ProfileDropdowns } from './ProfileDropdowns';
import { ProfileToggles } from './ProfileToggles';

export interface CustomFormProps {
  readonly profile: UserProfile;
  readonly onChange: (updated: UserProfile) => void;
}

/**
 * Granular adjustment form allowing exact tuning of family lifestyle profile.
 */
export function ProfileCustomForm({ profile, onChange }: CustomFormProps): React.JSX.Element {
  return (
    <div className="space-y-4 pt-3 border-t border-stone-200 dark:border-stone-800">
      <ProfileToggles profile={profile} onChange={onChange} />
      <ProfileDropdowns profile={profile} onChange={onChange} />
    </div>
  );
}
