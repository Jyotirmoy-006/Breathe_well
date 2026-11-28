/**
 * @file useJournalState.ts
 * @description Master state management hook coordinating air quality, timeline, and plan generation.
 */

'use client';

import { useState } from 'react';

import { PROFILE_PRESETS } from '@/domain/profile/presets';
import type { UserProfile } from '@/domain/profile/types';
import { DEFAULT_LOCATION } from '@/features/location/types';
import type { LocationItem } from '@/features/location/types';
import type { PlanLocale } from '@/features/plan/types';

import { useActionSelection } from './useActionSelection';
import { useAirQualityData } from './useAirQualityData';
import { usePlanOrchestration } from './usePlanOrchestration';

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

  const { liveMetrics, hourly, windows, weatherExplainer, isFallback } =
    useAirQualityData(location);
  const { allActions, selectedActionIds, toggleAction, selectAllActions, deselectAllActions } =
    useActionSelection();
  const { plan, planMode, isEnriching, enrichError, enrichPlanWithAi } = usePlanOrchestration(
    profile,
    liveMetrics.currentPm25,
    locale,
  );

  return {
    location,
    setLocation,
    liveMetrics,
    hourly,
    windows,
    weatherExplainer,
    isFallback,
    scrubberIndex,
    setScrubberIndex,
    locale,
    setLocale,
    profile,
    setProfile,
    allActions,
    selectedActionIds,
    plan,
    planMode,
    isEnriching,
    enrichError,
    enrichPlanWithAi,
    toggleAction,
    selectAllActions,
    deselectAllActions,
  };
}
