/**
 * @file useJournalState.ts
 * @description Master state management hook coordinating air quality, timeline, and plan generation.
 */

'use client';

import { useMemo, useState } from 'react';

import { generatePlan } from '@/domain/planner/engine';
import type { ActionPlan } from '@/domain/planner/types';
import { PROFILE_PRESETS } from '@/domain/profile/presets';
import type { UserProfile } from '@/domain/profile/types';
import { createPm25UgM3 } from '@/domain/types';
import { DEFAULT_LOCATION } from '@/features/location/types';
import type { LocationItem } from '@/features/location/types';
import type { PlanLocale } from '@/features/plan/types';

import { useActionSelection } from './useActionSelection';
import { useAirQualityData } from './useAirQualityData';

const DEFAULT_PROFILE = PROFILE_PRESETS[0]?.profile ?? {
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

/**
 * Coordinates all journal state: location, live metrics, forecast timeline, profile, and action plan.
 */
export function useJournalState() {
  const [location, setLocation] = useState<LocationItem>(DEFAULT_LOCATION);
  const [scrubberIndex, setScrubberIndex] = useState(0);
  const [locale, setLocale] = useState<PlanLocale>('en');
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);

  const { liveMetrics, hourly, windows, weatherExplainer } = useAirQualityData(location);
  const { allActions, selectedActionIds, toggleAction, selectAllActions, deselectAllActions } =
    useActionSelection();

  const plan: ActionPlan = useMemo(
    () => generatePlan(profile, createPm25UgM3(liveMetrics.currentPm25)),
    [profile, liveMetrics.currentPm25],
  );

  return {
    location,
    setLocation,
    liveMetrics,
    hourly,
    windows,
    weatherExplainer,
    scrubberIndex,
    setScrubberIndex,
    locale,
    setLocale,
    profile,
    setProfile,
    allActions,
    selectedActionIds,
    plan,
    toggleAction,
    selectAllActions,
    deselectAllActions,
  };
}
