/**
 * @file translations.ts
 * @description Curated localized UI strings for English, Hindi (हिन्दी), and Bengali (বাংলা).
 */

import type { PlanLocale, PlanTabId } from './types';

export interface PlanTranslation {
  readonly title: string;
  readonly medicalWarning: string;
  readonly tabs: Record<PlanTabId, string>;
  readonly whyThisMatters: string;
  readonly evidenceSource: string;
  readonly includeInImpact: string;
  readonly timeBlocks: Record<string, string>;
  readonly effortLabels: Record<number, string>;
  readonly costLabels: Record<string, string>;
}

export const PLAN_TRANSLATIONS: Record<PlanLocale, PlanTranslation> = {
  en: {
    title: 'Your personalized air protection plan',
    medicalWarning:
      'If experiencing breathing difficulty or chest discomfort, seek medical care immediately.',
    tabs: {
      routine: 'Routine',
      home: 'Home air',
      swaps: 'Swaps',
      community: 'Community',
    },
    whyThisMatters: 'Why this matters',
    evidenceSource: 'Evidence source',
    includeInImpact: 'Include in impact simulation',
    timeBlocks: {
      morning: 'Morning (06:00 AM – 09:00 AM)',
      commute: 'Commute hours',
      midday: 'Midday (11:00 AM – 03:00 PM)',
      evening: 'Evening (04:00 PM – 07:30 PM)',
      night: 'Night (08:00 PM – 06:00 AM)',
      all_day: 'All day',
    },
    effortLabels: {
      1: 'Low Effort',
      2: 'Med Effort',
      3: 'High Effort',
    },
    costLabels: {
      free: 'Free',
      low: 'Low Cost',
      medium: 'Med Cost',
      high: 'High Cost',
    },
  },
  hi: {
    title: 'आपकी व्यक्तिगत वायु सुरक्षा योजना',
    medicalWarning: 'यदि सांस लेने में कठिनाई या सीने में तकलीफ महसूस हो, तो तुरंत चिकित्सकीय सहायता लें।',
    tabs: {
      routine: 'दैनिक दिनचर्या',
      home: 'घरेलू हवा',
      swaps: 'टिकाऊ विकल्प',
      community: 'सामुदायिक पहल',
    },
    whyThisMatters: 'यह क्यों जरूरी है',
    evidenceSource: 'प्रमाण स्रोत',
    includeInImpact: 'प्रभाव गणना में शामिल करें',
    timeBlocks: {
      morning: 'सुबह (06:00 AM – 09:00 AM)',
      commute: 'यात्रा का समय',
      midday: 'दोपहर (11:00 AM – 03:00 PM)',
      evening: 'शाम (04:00 PM – 07:30 PM)',
      night: 'रात (08:00 PM – 06:00 AM)',
      all_day: 'पूरे दिन',
    },
    effortLabels: {
      1: 'कम',
      2: 'मध्यम',
      3: 'उच्च',
    },
    costLabels: {
      free: 'मुफ़्त',
      low: 'कम',
      medium: 'मध्यम',
      high: 'उच्च',
    },
  },
  bn: {
    title: 'আপনার ব্যক্তিগত বায়ু সুরক্ষা পরিকল্পনা',
    medicalWarning: 'শ্বাসকষ্ট বা বুকে অস্বস্তি অনুভব করলে অবিলম্বে চিকিৎসকের পরামর্শ নিন।',
    tabs: {
      routine: 'দৈনন্দিন রুটিন',
      home: 'ঘরের বাতাস',
      swaps: 'বিকল্প ব্যবস্থা',
      community: 'সামাজিক উদ্যোগ',
    },
    whyThisMatters: 'এটি কেন গুরুত্বপূর্ণ',
    evidenceSource: 'তথ্যের উৎস',
    includeInImpact: 'প্রভাব হিসেবে যোগ করুন',
    timeBlocks: {
      morning: 'সকাল (০৬:০০ AM – ০৯:০০ AM)',
      commute: 'যাতায়াতের সময়',
      midday: 'দুপুর (১১:০০ AM – ০৩:০০ PM)',
      evening: 'সন্ধ্যা (০৪:০০ PM – ০৭:৩০ PM)',
      night: 'রাত (০৮:০০ PM – ০৬:০০ AM)',
      all_day: 'সারাদিন',
    },
    effortLabels: {
      1: 'কম',
      2: 'মাঝারি',
      3: 'বেশি',
    },
    costLabels: {
      free: 'বিনামূল্যে',
      low: 'কম',
      medium: 'মাঝারি',
      high: 'বেশি',
    },
  },
};
