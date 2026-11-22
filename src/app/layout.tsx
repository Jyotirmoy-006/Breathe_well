/**
 * @file layout.tsx
 * @description Root layout for SaafSaans. Loads fonts and sets up accessibility structure.
 */

import type { Metadata, Viewport } from 'next';
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { headers } from 'next/headers';

import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f5' },
    { media: '(prefers-color-scheme: dark)', color: '#121212' },
  ],
};

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-display',
  axes: ['opsz', 'SOFT', 'WONK'],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-body',
  weight: ['400', '600'],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-mono',
  weight: ['400', '500'],
});

/** Root metadata for SaafSaans. */
export const metadata: Metadata = {
  metadataBase: new URL('https://saaf-saans.vercel.app'),
  title: {
    default: 'SaafSaans — साफ़ साँस',
    template: '%s | SaafSaans — साफ़ साँस',
  },
  description:
    'SaafSaans (साफ़ साँस) — GenAI-powered winter smog assistant. Know your air, protect your lungs.',
  keywords: ['air quality', 'AQI', 'smog', 'PM2.5', 'Delhi', 'India', 'health'],
  authors: [{ name: 'SaafSaans (साफ़ साँस) Team' }],
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.ico',
  },
};

/** Root layout component wrapping all pages. */
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const nonce = headersList.get('x-nonce') ?? undefined;

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
      nonce={nonce}
    >
      <body className="font-body bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="fixed -top-16 left-4 z-50 rounded-md bg-stone-900 px-4 py-2 text-stone-100 shadow-lg transition-all focus:top-4 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-stone-100 dark:text-stone-900"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
