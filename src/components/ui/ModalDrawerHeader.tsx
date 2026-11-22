/**
 * @file ModalDrawerHeader.tsx
 * @description Accessible header for Radix modal dialog and slide-over drawer.
 */

import * as Dialog from '@radix-ui/react-dialog';
import type React from 'react';

import { CloseIcon } from './icons';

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
        <Dialog.Title className="text-lg font-bold font-serif text-card-foreground">
          {title}
        </Dialog.Title>
        {description && (
          <Dialog.Description className="text-xs text-muted-foreground mt-0.5">
            {description}
          </Dialog.Description>
        )}
      </div>
      <Dialog.Close asChild>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-card-foreground hover:bg-muted cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <CloseIcon />
        </button>
      </Dialog.Close>
    </div>
  );
}
