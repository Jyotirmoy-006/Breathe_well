/**
 * @file ActionItemCard.tsx
 * @description Accessible expandable card detailing an intervention's rationale and evidence.
 */

'use client';

import type React from 'react';
import { useState } from 'react';

import { ActionCardBadges } from './ActionCardBadges';
import { ActionCardDetails } from './ActionCardDetails';
import { ActionCardHeader } from './ActionCardHeader';
import type { ActionCardProps } from './types';

/**
 * Expandable card revealing scientific rationale, cost, and emissions savings.
 */
export function ActionItemCard({
  item,
  isSelected,
  onToggle,
  locale,
  className = '',
}: ActionCardProps): React.JSX.Element {
  const [isExpanded, setIsExpanded] = useState(false);
  const { action, rationale } = item;

  return (
    <div
      className={`rounded-xl border transition-all p-4 ${
        isSelected
          ? 'border-[#1A5341] bg-white dark:border-[#2DD4BF] dark:bg-stone-900 shadow-xs'
          : 'border-stone-200 bg-white/70 dark:border-stone-800 dark:bg-stone-900/60'
      } ${className}`}
    >
      <ActionCardHeader
        action={action}
        isSelected={isSelected}
        isExpanded={isExpanded}
        onToggle={() => {
          onToggle(action.id);
        }}
        onToggleExpand={() => {
          setIsExpanded((prev) => !prev);
        }}
      />
      <ActionCardBadges action={action} />
      {isExpanded && <ActionCardDetails action={action} rationale={rationale} locale={locale} />}
    </div>
  );
}
