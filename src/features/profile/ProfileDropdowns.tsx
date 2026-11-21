/**
 * @file ProfileDropdowns.tsx
 * @description Strongly-typed dropdown selector grid for lifestyle and dwelling parameters.
 */

import type React from 'react';

import type { SelectOption } from '../../components/ui/SelectField';
import { SelectField } from '../../components/ui/SelectField';
import type { BudgetTier, CommuteMode, UserProfile } from '../../domain/profile/types';

import { DwellingDropdowns } from './DwellingDropdowns';

const COMMUTE_OPTIONS: readonly SelectOption<CommuteMode>[] = [
  { value: 'metro_bus', label: 'Metro / Public Bus' },
  { value: 'walk_cycle', label: 'Walk / Bicycle' },
  { value: 'two_wheeler', label: 'Two-Wheeler' },
  { value: 'car_ac', label: 'Car with AC' },
  { value: 'wfh', label: 'Work from Home' },
];

const BUDGET_OPTIONS: readonly SelectOption<BudgetTier>[] = [
  { value: 'free', label: 'Free (Zero-cost)' },
  { value: 'low', label: 'Low (Affordable)' },
  { value: 'flexible', label: 'Flexible (Appliances)' },
];

const SIZE_OPTIONS: readonly SelectOption<number>[] = [
  { value: 1, label: '1 member' },
  { value: 2, label: '2 members' },
  { value: 4, label: '4 members' },
  { value: 6, label: '6 members' },
];

export interface ProfileDropdownsProps {
  readonly profile: UserProfile;
  readonly onChange: (updated: UserProfile) => void;
}

export function ProfileDropdowns({ profile, onChange }: ProfileDropdownsProps): React.JSX.Element {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
      <SelectField
        id="profile-size"
        label="Household Size"
        value={profile.householdSize}
        options={SIZE_OPTIONS}
        onChange={(householdSize) => {
          onChange({ ...profile, householdSize });
        }}
      />
      <SelectField
        id="profile-commute"
        label="Daily Commute"
        value={profile.commuteMode}
        options={COMMUTE_OPTIONS}
        onChange={(commuteMode) => {
          onChange({ ...profile, commuteMode });
        }}
      />
      <DwellingDropdowns profile={profile} onChange={onChange} />
      <SelectField
        id="profile-budget"
        label="Budget Tier"
        value={profile.budget}
        options={BUDGET_OPTIONS}
        onChange={(budget) => {
          onChange({ ...profile, budget });
        }}
      />
    </div>
  );
}
