/**
 * @file ModelExplanationDrawer.tsx
 * @description Slide-over drawer explaining the non-double-counting multiplicative mathematical model.
 */

import type React from 'react';

import { ModalDrawer } from '../../components/ui/ModalDrawer';

import { ModelCitations } from './ModelCitations';
import { ModelFormulas } from './ModelFormulas';

interface ExplanationDrawerProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

/**
 * Explanatory slide-over laying bare the empirical formulas and scientific citations.
 */
export function ModelExplanationDrawer({
  isOpen,
  onClose,
}: ExplanationDrawerProps): React.JSX.Element {
  return (
    <ModalDrawer
      isOpen={isOpen}
      onClose={onClose}
      title="How We Estimate Your Impact"
      description="Transparent mathematical modeling of exposure reduction and emissions offsets."
      mode="drawer"
    >
      <div className="space-y-4 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
        <ModelFormulas />
        <ModelCitations />
      </div>
    </ModalDrawer>
  );
}
