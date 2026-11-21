/**
 * @file ModalDrawer.tsx
 * @description Accessible slide-over drawer / modal dialog with focus trap & ARIA attributes.
 */

import * as Dialog from '@radix-ui/react-dialog';
import type React from 'react';

import { ModalDrawerHeader } from './ModalDrawerHeader';

export interface ModalDrawerProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly title: string;
  readonly description?: string;
  readonly children: React.ReactNode;
  readonly mode?: 'drawer' | 'modal';
}

/**
 * Slide-over drawer and dialog overlay implementing accessible focus traps.
 */
export function ModalDrawer({
  isOpen,
  onClose,
  title,
  description,
  children,
  mode = 'drawer',
}: ModalDrawerProps): React.JSX.Element {
  const contentPlacement =
    mode === 'drawer'
      ? 'fixed right-0 top-0 bottom-0 w-full max-w-lg shadow-2xl overflow-y-auto border-l border-stone-300 dark:border-stone-800'
      : 'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md shadow-2xl rounded-2xl border border-stone-300 dark:border-stone-800';

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-stone-900/50 backdrop-blur-xs transition-opacity animate-in fade-in" />
        <Dialog.Content
          className={`z-50 bg-[#FAF6EE] dark:bg-[#1A1D23] text-stone-900 dark:text-stone-100 p-6 ${contentPlacement}`}
        >
          <ModalDrawerHeader title={title} description={description} onClose={onClose} />
          <div className="mt-2">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
