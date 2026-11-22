/**
 * @file PlanHeader.tsx
 * @description Header for Section 04 Your plan with language selector and AI enrichment trigger.
 */

import type React from 'react';

import { HourglassIcon, SparklesIcon } from '@/components/ui';

import { PlanLanguageSelector } from './PlanLanguageSelector';
import type { PlanLocale } from './types';

export interface PlanHeaderProps {
  readonly title: string;
  readonly activeLocale: PlanLocale;
  readonly onLocaleChange: (loc: PlanLocale) => void;
  readonly planMode?: 'rule-based' | 'ai' | undefined;
  readonly isEnriching?: boolean | undefined;
  readonly onRegenerateAi?: (() => void) | undefined;
}

interface PlanAiEnrichButtonProps {
  readonly isEnriching: boolean;
  readonly planMode: 'rule-based' | 'ai';
  readonly onRegenerateAi: () => void;
}

function PlanAiEnrichButton({
  isEnriching,
  planMode,
  onRegenerateAi,
}: PlanAiEnrichButtonProps): React.JSX.Element {
  const label = isEnriching
    ? 'Personalizing...'
    : planMode === 'ai'
      ? 'Regenerate with AI'
      : 'Personalize with AI';

  return (
    <button
      type="button"
      onClick={onRegenerateAi}
      disabled={isEnriching}
      aria-label="Regenerate plan with AI"
      className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-primary/30 text-primary hover:bg-primary/10 transition-colors disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <span aria-hidden="true">
        {isEnriching ? (
          <HourglassIcon className="h-3.5 w-3.5" />
        ) : (
          <SparklesIcon className="h-3.5 w-3.5" />
        )}
      </span>
      <span>{label}</span>
    </button>
  );
}

export function PlanHeader({
  title,
  activeLocale,
  onLocaleChange,
  planMode = 'rule-based',
  isEnriching = false,
  onRegenerateAi,
}: PlanHeaderProps): React.JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-300 dark:border-stone-800 pb-3">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-bold text-primary tracking-wider uppercase">
          04
        </span>
        <h2 id="section-your-plan" className="text-xl sm:text-2xl font-bold font-serif">
          {title}
        </h2>
      </div>
      <div className="flex items-center gap-2">
        {onRegenerateAi && (
          <PlanAiEnrichButton
            isEnriching={isEnriching}
            planMode={planMode}
            onRegenerateAi={onRegenerateAi}
          />
        )}
        <PlanLanguageSelector activeLocale={activeLocale} onChangeLocale={onLocaleChange} />
      </div>
    </div>
  );
}
