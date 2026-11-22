/**
 * @file HeroVerdict.tsx
 * @description Plain-language verdict banner, honest attribution callout, and AI/rule plan status pill.
 */

import type React from 'react';

import { Badge } from '@/components/ui/Badge';
import { GearIcon, SparklesIcon } from '@/components/ui/icons';
import { getAqiCategoryVerdict, getAqiHealthRecommendation } from '@/domain/aqi/category';
import type { AqiCategory } from '@/domain/aqi/constants';
import type { WeatherExplainer } from '@/domain/weather';

import { VerdictAttribution } from './VerdictAttribution';
import { VerdictCard } from './VerdictCard';

export interface HeroVerdictProps {
  readonly category: AqiCategory;
  readonly weatherExplainer?: WeatherExplainer | null | undefined;
  readonly planMode?: 'ai' | 'rule-based' | undefined;
  readonly planModeReason?: string | undefined;
  readonly className?: string | undefined;
}

/**
 * Health verdict and meteorological cause explainer banner for the hero section.
 */
export function HeroVerdict({
  category,
  weatherExplainer,
  planMode = 'rule-based',
  planModeReason,
  className = '',
}: HeroVerdictProps): React.JSX.Element {
  const verdict = getAqiCategoryVerdict(category);
  const recommendation = getAqiHealthRecommendation(category);

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex flex-wrap items-center gap-2">
        <Badge
          variant={planMode === 'ai' ? 'accent' : 'neutral'}
          icon={
            planMode === 'ai' ? (
              <SparklesIcon className="h-3 w-3 inline" />
            ) : (
              <GearIcon className="h-3 w-3 inline" />
            )
          }
        >
          {planMode === 'ai' ? 'AI-personalized plan' : 'Rule-based plan'}
        </Badge>
        {planModeReason && (
          <span className="text-xs text-stone-600 dark:text-stone-400">({planModeReason})</span>
        )}
      </div>

      <VerdictCard
        verdict={verdict}
        recommendation={recommendation}
        weatherExplainer={weatherExplainer}
      />
      <VerdictAttribution />
    </div>
  );
}
