/**
 * @file AttributionModal.tsx
 * @description Modal dialog providing technical attributions for AI models and data sources.
 */

'use client';

import type React from 'react';
import { useState } from 'react';

import { ModalDrawer } from '@/components/ui';

import { AttributionContent } from './AttributionContent';

export function AttributionModal(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIsOpen(true);
        }}
        className="underline hover:text-foreground text-xs transition-colors cursor-pointer"
        aria-label="Open Data & Model Attributions modal"
      >
        Data & Model Attributions
      </button>

      <ModalDrawer
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        title="Data & Model Attributions"
        description="Technical attributions for AI models, observational APIs, and health standards."
        mode="modal"
      >
        <AttributionContent />
      </ModalDrawer>
    </>
  );
}
