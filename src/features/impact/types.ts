/**
 * @file types.ts
 * @description Types for What-If impact simulation, action toggles, and mathematical explanations.
 */

import type { ActionCatalogEntry } from '@/domain/catalog/types';
import type { CombinedImpact } from '@/domain/impact/types';
import type { UserProfile } from '@/domain/profile/types';

export interface ImpactSectionProps {
  readonly allActions: readonly ActionCatalogEntry[];
  readonly selectedActionIds: ReadonlySet<string>;
  readonly onToggleAction: (actionId: string) => void;
  readonly onSelectAll: () => void;
  readonly onDeselectAll: () => void;
  readonly currentPm25?: number | undefined;
  readonly profile?: UserProfile | undefined;
  readonly className?: string | undefined;
}

export interface ExposureMeterProps {
  readonly impact: CombinedImpact;
  readonly onOpenExplanation: () => void;
  readonly doseRangeFormatted?: string | undefined;
  readonly className?: string | undefined;
}
