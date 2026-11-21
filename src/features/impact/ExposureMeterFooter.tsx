/**
 * @file ExposureMeterFooter.tsx
 * @description Confidence level and methodology trigger button for exposure meter.
 */

import type React from 'react';

import { Button } from '../../components/ui/Button';

export interface ExposureMeterFooterProps {
  readonly confidence: string;
  readonly onOpenExplanation?: (() => void) | undefined;
}

export function ExposureMeterFooter({
  confidence,
  onOpenExplanation,
}: ExposureMeterFooterProps): React.JSX.Element {
  return (
    <div className="pt-1 flex items-center justify-between">
      <span className="text-xs text-stone-600 dark:text-stone-400">
        Confidence: <strong className="capitalize">{confidence}</strong>
      </span>
      <Button variant="ghost" size="sm" onClick={onOpenExplanation}>
        🔍 How we estimate this
      </Button>
    </div>
  );
}
