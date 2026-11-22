/**
 * @file ImpactExposureMeter.tsx
 * @description Dynamic live animated gauge visualizing exposure reduction and emissions averted.
 */

import type React from 'react';

import { CarbonMetricsGrid } from './CarbonMetricsGrid';
import { ExposureMeterFooter } from './ExposureMeterFooter';
import { MeterProgressBar } from './MeterProgressBar';
import { ProtectionReadout } from './ProtectionReadout';
import type { ExposureMeterProps } from './types';

const PHYSICAL_CEILING_PCT = 85;
const PERCENT_SCALE = 100;

/**
 * Visual impact meter displaying real-time aggregated physiological and ecological benefits.
 */
export function ImpactExposureMeter({
  impact,
  onOpenExplanation,
  doseRangeFormatted,
  className = '',
}: ExposureMeterProps): React.JSX.Element {
  const highReduction = impact.exposureReductionPct.high;
  const progressRatio = Math.min(
    PERCENT_SCALE,
    Math.round((highReduction / PHYSICAL_CEILING_PCT) * PERCENT_SCALE),
  );

  return (
    <div
      role="region"
      aria-label="Simulated Personal Impact Assessment"
      className={`rounded-2xl border border-stone-300 dark:border-stone-800 bg-white/70 dark:bg-stone-900/70 p-5 space-y-4 shadow-xs ${className}`}
    >
      <ProtectionReadout impact={impact} doseRangeFormatted={doseRangeFormatted} />
      <MeterProgressBar progressRatio={progressRatio} />
      <CarbonMetricsGrid impact={impact} />
      <ExposureMeterFooter confidence={impact.confidence} onOpenExplanation={onOpenExplanation} />
    </div>
  );
}
