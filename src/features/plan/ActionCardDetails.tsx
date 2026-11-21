/**
 * @file ActionCardDetails.tsx
 * @description Expandable scientific evidence and behavioral justification panel.
 */

import type React from 'react';

import type { ActionCatalogEntry } from '../../domain/catalog/types';

import { PLAN_TRANSLATIONS } from './translations';
import type { PlanLocale } from './types';

export interface ActionCardDetailsProps {
  readonly action: ActionCatalogEntry;
  readonly rationale: string;
  readonly locale: PlanLocale;
}

export function ActionCardDetails({
  action,
  rationale,
  locale,
}: ActionCardDetailsProps): React.JSX.Element {
  const strings = PLAN_TRANSLATIONS[locale];

  return (
    <div className="mt-3 space-y-2 rounded-lg bg-stone-50 dark:bg-stone-800/50 p-3 text-xs border border-stone-200 dark:border-stone-800">
      <div>
        <span className="font-bold text-stone-900 dark:text-stone-100 block">
          {strings.whyThisMatters}:
        </span>
        <p className="text-stone-700 dark:text-stone-300 mt-0.5">{rationale}</p>
      </div>
      <div>
        <span className="font-bold text-stone-900 dark:text-stone-100 block">
          {strings.evidenceSource} ({action.coefficients.confidence}):
        </span>
        <p className="text-stone-600 dark:text-stone-400 mt-0.5">{action.evidenceNotes}</p>
      </div>
    </div>
  );
}
