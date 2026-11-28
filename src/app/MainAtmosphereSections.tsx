/**
 * @file MainAtmosphereSections.tsx
 * @description Top atmospheric context sections: Hero, Timeline, and Profile.
 */

'use client';

import dynamic from 'next/dynamic';
import type React from 'react';

import { HeroSection } from '@/features/hero';
import type { useJournalState } from '@/features/journal/useJournalState';

const TimelineSection = dynamic(
  () => import('@/features/timeline').then((mod) => mod.TimelineSection),
  { loading: () => null },
);

const ProfileSection = dynamic(
  () => import('@/features/profile').then((mod) => mod.ProfileSection),
  { loading: () => null },
);

export interface MainAtmosphereSectionsProps {
  readonly state: ReturnType<typeof useJournalState>;
}

export function MainAtmosphereSections({ state }: MainAtmosphereSectionsProps): React.JSX.Element {
  const selectedHourly = state.hourly[state.scrubberIndex];
  const scrubberPm25 = selectedHourly ? selectedHourly.pm25 : null;

  return (
    <>
      <HeroSection
        liveMetrics={state.liveMetrics}
        weatherExplainer={state.weatherExplainer}
        planMode={state.planMode}
        scrubberPm25={scrubberPm25}
        locationName={state.location.name}
        isFallback={state.isFallback}
      />
      <TimelineSection
        hourly={state.hourly}
        windows={state.windows}
        selectedIndex={state.scrubberIndex}
        onSelectIndex={state.setScrubberIndex}
        locationName={state.location.name}
      />
      <ProfileSection profile={state.profile} onProfileChange={state.setProfile} />
    </>
  );
}
