/**
 * @file ProfileHeader.tsx
 * @description Header for Section 03 Your household with customize toggle button.
 */

import type React from 'react';

import { Button, PencilIcon } from '@/components/ui';

export interface ProfileHeaderProps {
  readonly showCustom: boolean;
  readonly onToggleCustom: () => void;
}

export function ProfileHeader({
  showCustom,
  onToggleCustom,
}: ProfileHeaderProps): React.JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-300 dark:border-stone-800 pb-3">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-bold text-primary tracking-wider uppercase">
          03
        </span>
        <h2 id="section-your-household" className="text-xl sm:text-2xl font-bold font-serif">
          Your household
        </h2>
      </div>

      <Button variant="outline" size="sm" onClick={onToggleCustom} aria-expanded={showCustom}>
        {showCustom ? (
          'Hide adjustments'
        ) : (
          <span className="inline-flex items-center gap-1">
            <PencilIcon className="h-3.5 w-3.5" />
            Customize details
          </span>
        )}
      </Button>
    </div>
  );
}
