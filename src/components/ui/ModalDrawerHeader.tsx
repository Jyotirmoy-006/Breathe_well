/**
 * @file ModalDrawerHeader.tsx
 * @description Accessible header for Radix modal dialog and slide-over drawer.
 */

import * as Dialog from '@radix-ui/react-dialog';
import type React from 'react';

export interface ModalDrawerHeaderProps {
  readonly title: string;
  readonly description?: string | undefined;
  readonly onClose: () => void;
}

export function ModalDrawerHeader({
  title,
  description,
  onClose,
}: ModalDrawerHeaderProps): React.JSX.Element {
  return (
    <div className="flex items-start justify-between gap-4 mb-4">
      <div>
        <Dialog.Title className="text-lg font-bold font-serif">{title}</Dialog.Title>
        {description && (
          <Dialog.Description className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
            {description}
          </Dialog.Description>
        )}
      </div>
      <Dialog.Close asChild>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200 dark:text-stone-400 dark:hover:text-stone-100 dark:hover:bg-stone-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5341]"
        >
          ✕
        </button>
      </Dialog.Close>
    </div>
  );
}
