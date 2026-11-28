/**
 * @file PlanAiInsightsBanner.tsx
 * @description Displays AI personalization narrative, unquantified suggestions, or fallback notices.
 */

import type React from 'react';

import type { ActionPlan } from '@/domain/planner/types';

import type { PlanLocale } from './types';

const BANNER_LABELS = {
  en: {
    summaryHeading: 'AI Personalized Summary',
    unquantifiedTag: 'unquantified AI suggestion',
  },
  hi: {
    summaryHeading: 'AI व्यक्तिगत सारांश',
    unquantifiedTag: 'अमापित AI सुझाव',
  },
  bn: {
    summaryHeading: 'AI ব্যক্তিগত সারাংশ',
    unquantifiedTag: 'অপরিমাপিত AI পরামর্শ',
  },
} as const;

export interface PlanAiInsightsBannerProps {
  readonly plan: ActionPlan;
  readonly enrichError?: string | null | undefined;
  readonly locale?: PlanLocale | undefined;
}

function AiSuggestionsList({
  plan,
  unquantifiedTag,
}: {
  readonly plan: ActionPlan;
  readonly unquantifiedTag: string;
}): React.JSX.Element | null {
  const suggestions = plan.aiSuggestions;
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
      {suggestions.map((item, idx) => (
        <li key={`${item.title}-${String(idx)}`} className="leading-relaxed">
          <span className="font-semibold text-foreground">{item.title}:</span> {item.explanation}{' '}
          <span className="inline-block rounded bg-stone-200 dark:bg-stone-800 px-1.5 py-0.5 text-[10px] font-medium">
            {unquantifiedTag}
          </span>
        </li>
      ))}
    </ul>
  );
}

function AiInsightsCard({
  plan,
  labels,
}: {
  readonly plan: ActionPlan;
  readonly labels: { readonly summaryHeading: string; readonly unquantifiedTag: string };
}): React.JSX.Element {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-lg border border-primary/25 bg-primary/5 px-4 py-3 text-sm"
    >
      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
        {labels.summaryHeading}
      </p>
      {plan.aiNarrative && (
        <p className="mt-1 text-foreground leading-relaxed">{plan.aiNarrative}</p>
      )}
      <AiSuggestionsList plan={plan} unquantifiedTag={labels.unquantifiedTag} />
    </div>
  );
}

/** Renders AI personalization insights and non-blocking error alerts for Section 04. */
export function PlanAiInsightsBanner({
  plan,
  enrichError,
  locale = 'en',
}: PlanAiInsightsBannerProps): React.JSX.Element | null {
  const hasInsights = Boolean(plan.aiNarrative) || Boolean(plan.aiSuggestions?.length);
  if (!enrichError && !hasInsights) return null;

  return (
    <div className="space-y-2.5">
      {enrichError && (
        <div
          role="alert"
          className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200"
        >
          {enrichError}
        </div>
      )}
      {hasInsights && <AiInsightsCard plan={plan} labels={BANNER_LABELS[locale]} />}
    </div>
  );
}
