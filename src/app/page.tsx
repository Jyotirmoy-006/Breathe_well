/**
 * @file page.tsx
 * @description Master home page integrating Atmosphere Journal sections 01 to 05.
 */

'use client';

import type React from 'react';

import { JournalFooter } from '../components/layout/JournalFooter';
import { JournalHeader } from '../components/layout/JournalHeader';
import { ThemeProvider } from '../components/theme/ThemeContext';
import { useJournalState } from '../features/journal/useJournalState';

import { JournalMainSections } from './JournalMainSections';

function JournalContent(): React.JSX.Element {
  const state = useJournalState();

  return (
    <div className="min-h-screen flex flex-col paper-grain">
      <JournalHeader selectedLocation={state.location} onSelectLocation={state.setLocation} />
      <JournalMainSections state={state} />
      <JournalFooter />
    </div>
  );
}

/**
 * Root home page wrapped with the persistent theme context.
 */
export default function HomePage(): React.JSX.Element {
  return (
    <ThemeProvider>
      <JournalContent />
    </ThemeProvider>
  );
}
