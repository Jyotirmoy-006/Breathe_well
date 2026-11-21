/**
 * @file JournalFooter.tsx
 * @description Accessible editorial footer with Open-Meteo attribution, CPCB reference, and privacy policy.
 */

import type React from 'react';

import { FooterLinks } from './FooterLinks';
import { FooterNotice } from './FooterNotice';

/**
 * Editorial footer providing citations, regulatory links, and privacy disclosures.
 */
export function JournalFooter(): React.JSX.Element {
  return (
    <footer className="border-t border-stone-300 dark:border-stone-800 bg-[#FAF6EE] dark:bg-[#1A1D23] py-8 text-xs text-stone-600 dark:text-stone-400">
      <div className="max-w-6xl mx-auto px-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-serif font-bold text-stone-900 dark:text-stone-100">
              SaafSaans (साफ़ साँस)
            </p>
            <p className="text-[11px] text-stone-600 dark:text-stone-400">
              Personalized Winter Smog Defense Protocol
            </p>
          </div>
          <FooterLinks />
        </div>
        <FooterNotice />
      </div>
    </footer>
  );
}
