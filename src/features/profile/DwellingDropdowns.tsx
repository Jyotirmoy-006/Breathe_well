/**
 * @file DwellingDropdowns.tsx
 * @description Select fields for dwelling traits: Home type, Cooking fuel, and Winter heating.
 */

import type React from 'react';

import type { SelectOption } from '../../components/ui/SelectField';
import { SelectField } from '../../components/ui/SelectField';
import type { CookingFuel, HeatingMethod, HomeType, UserProfile } from '../../domain/profile/types';

const HOME_OPTIONS: readonly SelectOption<HomeType>[] = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'independent', label: 'Independent house' },
  { value: 'hostel', label: 'Hostel / Dorm' },
];

const FUEL_OPTIONS: readonly SelectOption<CookingFuel>[] = [
  { value: 'lpg_induction', label: 'LPG / Gas' },
  { value: 'electric', label: 'Electric / Induction' },
  { value: 'biomass_coal', label: 'Biomass / Chulha' },
];

const HEATING_OPTIONS: readonly SelectOption<HeatingMethod>[] = [
  { value: 'electric_heater', label: 'Electric Heater' },
  { value: 'none', label: 'No Space Heating' },
  { value: 'wood_angithi', label: 'Wood / Coal Angithi' },
];

export interface DwellingDropdownsProps {
  readonly profile: UserProfile;
  readonly onChange: (updated: UserProfile) => void;
}

export function DwellingDropdowns({
  profile,
  onChange,
}: DwellingDropdownsProps): React.JSX.Element {
  return (
    <>
      <SelectField
        id="profile-home"
        label="Home Type"
        value={profile.homeType}
        options={HOME_OPTIONS}
        onChange={(homeType) => {
          onChange({ ...profile, homeType });
        }}
      />
      <SelectField
        id="profile-fuel"
        label="Cooking Fuel"
        value={profile.cookingFuel}
        options={FUEL_OPTIONS}
        onChange={(cookingFuel) => {
          onChange({ ...profile, cookingFuel });
        }}
      />
      <SelectField
        id="profile-heating"
        label="Winter Heating"
        value={profile.heatingMethod}
        options={HEATING_OPTIONS}
        onChange={(heatingMethod) => {
          onChange({ ...profile, heatingMethod });
        }}
      />
    </>
  );
}
