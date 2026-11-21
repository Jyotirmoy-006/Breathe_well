/**
 * @file ProfileHeader.tsx
 * @description Header for Section 03 Your household with customize toggle button.
 */

import type React from 'react';

import { Button } from '../../components/ui/Button';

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
        <span className="font-mono text-xs font-bold text-[#1A5341] dark:text-[#2DD4BF] tracking-wider uppercase">
          03
        </span>
        <h2 id="section-your-household" className="text-xl sm:text-2xl font-bold font-serif">
          Your household
        </h2>
      </div>

      <Button variant="outline" size="sm" onClick={onToggleCustom} aria-expanded={showCustom}>
        {showCustom ? 'Hide adjustments' : '✏️ Customize details'}
      </Button>
    </div>
  );
}
