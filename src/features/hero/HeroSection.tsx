/**
 * @file HeroSection.tsx
 * @description Numbered section 01 Air now integrating the interactive skyline, particle simulation, dial, and verdict.
 */

import type React from 'react';

import { HeroHeader } from './HeroHeader';
import { HeroMetricsGrid } from './HeroMetricsGrid';
import { ParticleSimulation } from './ParticleSimulation';
import { SkylineHaze } from './SkylineHaze';
import type { HeroSectionProps } from './types';

/**
 * Section 01 Air now providing comprehensive real-time atmospheric assessment.
 */
export function HeroSection({
  liveMetrics,
  weatherExplainer,
  planMode = 'rule-based',
  planModeReason,
  scrubberPm25,
  locationName,
  isFallback,
  className = '',
}: HeroSectionProps): React.JSX.Element {
  const activePm25 = scrubberPm25 ?? liveMetrics.currentPm25;

  return (
    <section aria-labelledby="section-air-now" className={`space-y-6 ${className}`}>
      <HeroHeader scrubberPm25={scrubberPm25} locationName={locationName} isFallback={isFallback} />
      <div className="relative">
        <SkylineHaze pm25={activePm25} />
        <ParticleSimulation pm25={activePm25} />
      </div>
      <HeroMetricsGrid
        liveMetrics={liveMetrics}
        weatherExplainer={weatherExplainer}
        planMode={planMode}
        planModeReason={planModeReason}
      />
    </section>
  );
}
