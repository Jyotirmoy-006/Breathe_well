/**
 * @file PlanAiInsightsBanner.tsx
 * @description Displays AI personalization narrative, unquantified suggestions, or fallback notices.
 */

import type React from 'react';

import type { ActionPlan } from '@/domain/planner/types';

export interface PlanAiInsightsBannerProps {
  readonly plan: ActionPlan;
  readonly enrichError?: string | null | undefined;
}

function AiSuggestionsList({ plan }: { readonly plan: ActionPlan }): React.JSX.Element | null {
  const suggestions = plan.aiSuggestions;
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
      {suggestions.map((item) => (
        <li key={item.title} className="leading-relaxed">
          <span className="font-semibold text-foreground">{item.title}:</span> {item.explanation}{' '}
          <span className="inline-block rounded bg-stone-200 dark:bg-stone-800 px-1.5 py-0.5 text-[10px] font-medium">
            unquantified AI suggestion
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Renders AI personalization insights and non-blocking error alerts for Section 04. */
export function PlanAiInsightsBanner({
  plan,
  enrichError,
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
      {hasInsights && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-primary/25 bg-primary/5 px-4 py-3 text-sm"
        >
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
            AI Personalized Summary
          </p>
          {plan.aiNarrative && (
            <p className="mt-1 text-foreground leading-relaxed">{plan.aiNarrative}</p>
          )}
          <AiSuggestionsList plan={plan} />
        </div>
      )}
    </div>
  );
}
