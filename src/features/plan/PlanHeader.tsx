/**
 * @file PlanHeader.tsx
 * @description Header for Section 04 Your plan with language selector.
 */

import type React from 'react';

import { PlanLanguageSelector } from './PlanLanguageSelector';
import type { PlanLocale } from './types';

export interface PlanHeaderProps {
  readonly title: string;
  readonly activeLocale: PlanLocale;
  readonly onLocaleChange: (loc: PlanLocale) => void;
}

export function PlanHeader({
  title,
  activeLocale,
  onLocaleChange,
}: PlanHeaderProps): React.JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-300 dark:border-stone-800 pb-3">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-bold text-[#1A5341] dark:text-[#2DD4BF] tracking-wider uppercase">
          04
        </span>
        <h2 id="section-your-plan" className="text-xl sm:text-2xl font-bold font-serif">
          {title}
        </h2>
      </div>
      <PlanLanguageSelector activeLocale={activeLocale} onChangeLocale={onLocaleChange} />
    </div>
  );
}
