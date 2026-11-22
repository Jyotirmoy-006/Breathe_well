/**
 * @file profileBuilder.test.tsx
 * @description Unit tests for ProfileSection preset selection, custom toggles, and live summary badges.
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { PROFILE_PRESETS } from '../../../src/domain/profile/presets';
import type { UserProfile } from '../../../src/domain/profile/types';
import { ProfileSection } from '../../../src/features/profile/ProfileSection';

function ProfileSectionHarness({ initialProfile }: { initialProfile: UserProfile }) {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  return <ProfileSection profile={profile} onProfileChange={setProfile} />;
}

describe('ProfileSection', () => {
  const baseProfile = PROFILE_PRESETS[0]?.profile ?? {
    householdSize: 4,
    children: true,
    elderly: false,
    sensitiveGroup: true,
    homeType: 'apartment',
    commuteMode: 'car_ac',
    cookingFuel: 'lpg_induction',
    heatingMethod: 'electric_heater',
    hasAirPurifier: false,
    budget: 'flexible',
  };

  it('renders section heading 03 and all 4 quick presets', () => {
    render(<ProfileSection profile={baseProfile} onProfileChange={vi.fn()} />);
    expect(screen.getByRole('heading', { name: /your household/i })).toBeInTheDocument();
    expect(screen.getByText('Family with kids')).toBeInTheDocument();
    expect(screen.getByText('Elderly at home')).toBeInTheDocument();
    expect(screen.getByText('Daily commuter')).toBeInTheDocument();
    expect(screen.getByText('Hostel student')).toBeInTheDocument();
  });

  it('updates profile when clicking a preset button', () => {
    const handleProfileChange = vi.fn();
    render(<ProfileSection profile={baseProfile} onProfileChange={handleProfileChange} />);

    const studentPresetBtn = screen.getByText('Hostel student');
    fireEvent.click(studentPresetBtn);

    const studentPreset = PROFILE_PRESETS.find((p) => p.id === 'hostel-student');
    expect(handleProfileChange).toHaveBeenCalledWith(studentPreset?.profile);
  });

  it('expands custom adjustments form and toggles checkboxes', () => {
    render(<ProfileSectionHarness initialProfile={baseProfile} />);

    const customizeBtn = screen.getByRole('button', { name: /customize details/i });
    fireEvent.click(customizeBtn);

    const purifierCheckbox = screen.getByLabelText(/hepa purifier/i) as HTMLInputElement;
    expect(purifierCheckbox.checked).toBe(false);

    fireEvent.click(purifierCheckbox);
    expect(purifierCheckbox.checked).toBe(true);
    expect(screen.getAllByText('HEPA Purifier').length).toBeGreaterThanOrEqual(1);
  });

  it('updates household size and commute mode dropdowns', () => {
    render(<ProfileSectionHarness initialProfile={baseProfile} />);

    fireEvent.click(screen.getByRole('button', { name: /customize details/i }));

    const sizeSelect = screen.getByLabelText(/household size/i);
    fireEvent.change(sizeSelect, { target: { value: '2' } });
    expect(screen.getAllByText('2 members').length).toBeGreaterThanOrEqual(1);

    const commuteSelect = screen.getByLabelText(/daily commute/i);
    fireEvent.change(commuteSelect, { target: { value: 'walk_cycle' } });
    expect(screen.getByText('Walk / Cycle')).toBeInTheDocument();
  });

  it('updates children, elderly, sensitive toggles and dwelling selects', () => {
    const handleProfileChange = vi.fn();
    render(<ProfileSection profile={baseProfile} onProfileChange={handleProfileChange} />);

    fireEvent.click(screen.getByRole('button', { name: /customize details/i }));

    const childrenToggle = screen.getByLabelText(/children/i);
    fireEvent.click(childrenToggle);
    expect(handleProfileChange).toHaveBeenCalled();

    const elderlyToggle = screen.getByLabelText(/elderly/i);
    fireEvent.click(elderlyToggle);
    expect(handleProfileChange).toHaveBeenCalled();

    const sensitiveToggle = screen.getByLabelText(/sensitive health/i);
    fireEvent.click(sensitiveToggle);
    expect(handleProfileChange).toHaveBeenCalled();

    const homeSelect = screen.getByLabelText(/home type/i);
    fireEvent.change(homeSelect, { target: { value: 'hostel' } });
    expect(handleProfileChange).toHaveBeenCalled();

    const fuelSelect = screen.getByLabelText(/cooking fuel/i);
    fireEvent.change(fuelSelect, { target: { value: 'electric' } });
    expect(handleProfileChange).toHaveBeenCalled();

    const heatingSelect = screen.getByLabelText(/winter heating/i);
    fireEvent.change(heatingSelect, { target: { value: 'wood_angithi' } });
    expect(handleProfileChange).toHaveBeenCalled();

    const budgetSelect = screen.getByLabelText(/budget tier/i);
    fireEvent.change(budgetSelect, { target: { value: 'free' } });
    expect(handleProfileChange).toHaveBeenCalled();
  });

  it('renders single-member and elderly badges correctly in ProfileSummaryBadge', () => {
    const singleElderlyProfile: UserProfile = {
      ...baseProfile,
      householdSize: 1,
      elderly: true,
      children: false,
    };
    render(<ProfileSection profile={singleElderlyProfile} onProfileChange={vi.fn()} />);
    expect(screen.getByText('1 member')).toBeInTheDocument();
    expect(screen.getByText('Elderly')).toBeInTheDocument();
  });

  it('renders ProfilePresetsBar with active preset selected state', async () => {
    const { ProfilePresetsBar } = await import('../../../src/features/profile/ProfilePresetsBar');
    render(<ProfilePresetsBar activePresetId="family-with-kids" onSelectPreset={vi.fn()} />);
    const selectedBtn = screen.getByText('Family with kids').closest('button');
    expect(selectedBtn).toHaveClass('border-primary');
  });

  it('renders sensitive health, HEPA purifier, and custom fallback badges in ProfileSummaryBadge', async () => {
    const { ProfileSummaryBadge } =
      await import('../../../src/features/profile/ProfileSummaryBadge');
    const customProfile: UserProfile = {
      ...baseProfile,
      sensitiveGroup: true,
      hasAirPurifier: true,
      commuteMode: 'custom_mode' as UserProfile['commuteMode'],
      homeType: 'treehouse' as UserProfile['homeType'],
    };
    render(<ProfileSummaryBadge profile={customProfile} />);
    expect(screen.getByText('Sensitive health')).toBeInTheDocument();
    expect(screen.getByText('HEPA Purifier')).toBeInTheDocument();
    expect(screen.getByText('custom_mode')).toBeInTheDocument();
    expect(screen.getByText('treehouse')).toBeInTheDocument();
  });
});
