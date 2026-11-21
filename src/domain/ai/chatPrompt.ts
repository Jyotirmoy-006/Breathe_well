/**
 * @file chatPrompt.ts
 * @description Secure delimiter-isolated prompt builder for grounded follow-up chat Q&A.
 * Rebuilds context from verified catalog actions and profile state; forbids raw client objects and medical advice.
 */

import { computeCpcbCategory } from '@/domain/aqi/category';
import { getActionById } from '@/domain/catalog/actions';
import type { UserProfile } from '@/domain/profile/types';
import { sanitizePromptText } from '@/domain/sanitize';
import { createPm25UgM3 } from '@/domain/types';

/** Input parameters required to construct the grounded chat prompt. */
export interface GroundedChatPromptInput {
  readonly question: string;
  readonly profile?: UserProfile | undefined;
  readonly currentPm25?: number | undefined;
  readonly actionIds?: readonly string[] | undefined;
  readonly locale?: 'en' | 'hi' | 'bn' | undefined;
}

const MAX_QUESTION_LENGTH = 300;
const DEFAULT_PROMPT_PM25 = 150;

function formatProfileContext(profile?: UserProfile): string {
  if (!profile) return 'Standard urban household.';
  const flags: string[] = [];
  if (profile.children) flags.push('Children present');
  if (profile.elderly) flags.push('Elderly present');
  if (profile.sensitiveGroup) flags.push('Respiratory/Cardiac risk');

  return [
    `Household size: ${String(profile.householdSize)}`,
    `Vulnerabilities: ${flags.length > 0 ? flags.join(', ') : 'None reported'}`,
    `Cooking: ${profile.cookingFuel}`,
    `Heating: ${profile.heatingMethod}`,
    `Home: ${profile.homeType}`,
    `Commute: ${profile.commuteMode}`,
  ].join('; ');
}

function formatCatalogActions(actionIds?: readonly string[]): string {
  if (!actionIds || actionIds.length === 0) {
    return 'General CPCB winter smog safeguards.';
  }
  const lines: string[] = [];
  for (const id of actionIds) {
    const action = getActionById(id);
    if (action) {
      lines.push(`- [${action.category}] ${action.title}: ${action.description}`);
    }
  }
  return lines.length > 0 ? lines.join('\n') : 'General CPCB winter smog safeguards.';
}

function getLanguageInstruction(locale?: 'en' | 'hi' | 'bn'): string {
  if (locale === 'hi') {
    return '5. LANGUAGE: Respond strictly in Hindi (हिंदी) using clean, accessible Devanagari script.';
  }
  if (locale === 'bn') {
    return '5. LANGUAGE: Respond strictly in Bengali (বাংলা) using clean, accessible Bengali script.';
  }
  return '5. LANGUAGE: Respond in English.';
}

/**
 * Builds an injection-safe, grounded prompt for the Gemini LLM chat streaming assistant.
 *
 * @param input - Validated question, profile, PM2.5, action IDs, and locale.
 * @returns Fully formatted system and data prompt string.
 */
export function buildGroundedChatPrompt(input: GroundedChatPromptInput): string {
  const safeQuestion = sanitizePromptText(input.question, MAX_QUESTION_LENGTH);
  const profileSummary = formatProfileContext(input.profile);
  const actionsSummary = formatCatalogActions(input.actionIds);
  const langRule = getLanguageInstruction(input.locale);

  const pm25Value = input.currentPm25 ?? DEFAULT_PROMPT_PM25;
  const aqiCategory = computeCpcbCategory(createPm25UgM3(pm25Value));

  return [
    'You are the SaafSaans (साफ़ साँस) Follow-up Assistant.',
    '<<<INSTRUCTIONS>>>',
    'STRICT GROUNDING & SAFETY RULES:',
    '1. STRICT GROUNDING: Answer ONLY using facts from the provided Plan Actions, Household Profile, and official CPCB winter smog guidelines.',
    '2. ZERO MEDICAL ADVICE: Do NOT prescribe medications, diagnose health conditions, or advise clinical dosages.',
    '3. CONCISE & EMPATHETIC: Keep your answer to 2-4 clear, actionable sentences. No unnecessary filler.',
    '4. NO HALLUCINATION: If the answer cannot be determined from the plan context or CPCB guidelines, politely say so.',
    langRule,
    '<<<END_INSTRUCTIONS>>>',
    '<<<PLAN_CONTEXT>>>',
    `CURRENT_AIR_QUALITY: PM2.5 ${String(pm25Value)} µg/m³ (${aqiCategory})`,
    `HOUSEHOLD_PROFILE: ${profileSummary}`,
    'ACTIONS_IN_PLAN:',
    actionsSummary,
    '<<<END_PLAN_CONTEXT>>>',
    '<<<USER_QUESTION>>>',
    safeQuestion,
    '<<<END_USER_QUESTION>>>',
  ].join('\n');
}
