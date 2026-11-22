/**
 * @file RoutineTab.tsx
 * @description Tab 1: Time-blocked daily schedule for personal exposure mitigation.
 */

import type React from 'react';

import type { TimeBlockGroup } from '@/domain/planner/types';

import { ActionItemCard } from './ActionItemCard';
import { PLAN_TRANSLATIONS } from './translations';
import type { PlanLocale } from './types';

interface RoutineTabProps {
  readonly timeBlocks: readonly TimeBlockGroup[];
  readonly selectedActionIds: ReadonlySet<string>;
  readonly onToggleAction: (actionId: string) => void;
  readonly locale: PlanLocale;
}

interface TimeBlockSectionProps {
  readonly block: TimeBlockGroup;
  readonly blockTitle: string;
  readonly selectedActionIds: ReadonlySet<string>;
  readonly onToggleAction: (actionId: string) => void;
  readonly locale: PlanLocale;
}

function TimeBlockSection({
  block,
  blockTitle,
  selectedActionIds,
  onToggleAction,
  locale,
}: TimeBlockSectionProps): React.JSX.Element {
  return (
    <div key={block.timeBlock} className="space-y-3">
      <div className="flex items-center gap-2 border-b border-stone-200 dark:border-stone-800 pb-1.5">
        <span className="font-mono text-xs font-bold text-primary uppercase">⏱ {blockTitle}</span>
      </div>
      {block.timeBlock === 'night' && (
        <p className="text-xs text-amber-950 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-lg border border-amber-300 dark:border-amber-800">
          <strong>Nocturnal Inversion Advisory:</strong> Ground cooling traps particulate matter in
          a shallow 50–100m layer overnight. Keep sleeping areas sealed and air scrubbers running.
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {block.actions.map((item) => (
          <ActionItemCard
            key={item.action.id}
            item={item}
            isSelected={selectedActionIds.has(item.action.id)}
            onToggle={onToggleAction}
            locale={locale}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Tab 1 displaying time-blocked sequence of actions across morning, commute, day, and night.
 */
export function RoutineTab({
  timeBlocks,
  selectedActionIds,
  onToggleAction,
  locale,
}: RoutineTabProps): React.JSX.Element {
  const strings = PLAN_TRANSLATIONS[locale];

  return (
    <div className="space-y-6">
      {timeBlocks.map((block) => {
        if (block.actions.length === 0) return null;
        const blockTitle = strings.timeBlocks[block.timeBlock] ?? block.timeBlock;

        return (
          <TimeBlockSection
            key={block.timeBlock}
            block={block}
            blockTitle={blockTitle}
            selectedActionIds={selectedActionIds}
            onToggleAction={onToggleAction}
            locale={locale}
          />
        );
      })}
    </div>
  );
}
