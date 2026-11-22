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
    <footer className="border-t border-border bg-card py-8 text-xs text-muted-foreground">
      <div className="max-w-6xl mx-auto px-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-serif font-bold text-foreground">SaafSaans (साफ़ साँस)</p>
            <p className="text-[11px] text-muted-foreground">
              Personalized Winter Smog Defense Protocol · Powered by Google Gemini AI
            </p>
          </div>
          <FooterLinks />
        </div>
        <FooterNotice />
      </div>
    </footer>
  );
}
