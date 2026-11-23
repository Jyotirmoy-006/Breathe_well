/**
 * @file MainAtmosphereSections.tsx
 * @description Top atmospheric context sections: Hero, Timeline, and Profile.
 */

'use client';

import type React from 'react';

import { HeroSection } from '@/features/hero';
import type { useJournalState } from '@/features/journal/useJournalState';
import { ProfileSection } from '@/features/profile';
import { TimelineSection } from '@/features/timeline';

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
