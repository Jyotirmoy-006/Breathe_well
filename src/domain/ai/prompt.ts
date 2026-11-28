/**
 * @file prompt.ts
 * @description Secure prompt generator with delimiter isolation and strict guardrails.
 */

import type { AqiCategory } from '@/domain/aqi/constants';
import type { UserProfile } from '@/domain/profile/types';

/** Parameters needed to compose the prompt for the generative AI assistant. */
export interface PlanAiPromptInput {
  readonly profile: UserProfile;
  readonly aqiCategory: AqiCategory;
  readonly aqiVerdict: string;
  readonly selectedActionIds: readonly string[];
  readonly locale?: 'en' | 'hi' | 'bn' | undefined;
}

function sanitizeText(text: string): string {
  return text.replace(/<<<|>>>/g, '');
}

function formatProfileJson(profile: UserProfile): string {
  const sanitized = {
    householdSize: profile.householdSize,
    children: profile.children,
    elderly: profile.elderly,
    sensitiveGroup: profile.sensitiveGroup,
    homeType: sanitizeText(profile.homeType),
    commuteMode: sanitizeText(profile.commuteMode),
    cookingFuel: sanitizeText(profile.cookingFuel),
    heatingMethod: sanitizeText(profile.heatingMethod),
    hasAirPurifier: profile.hasAirPurifier,
    budget: sanitizeText(profile.budget),
  };
  return JSON.stringify(sanitized);
}

function getLanguageInstruction(locale?: 'en' | 'hi' | 'bn'): string {
  if (locale === 'hi') {
    return '5. LANGUAGE: Respond strictly in Hindi (हिंदी).';
  }
  if (locale === 'bn') {
    return '5. LANGUAGE: Respond strictly in Bengali (বাংলা).';
  }
  return '5. LANGUAGE: Respond in English.';
}

/** Master system instruction for plan personalization. */
export const PLAN_SYSTEM_INSTRUCTION = [
  'You are the AI lifestyle companion for RespireIQ.',
  'STRICT GUARDRAILS:',
  '1. ZERO NUMBERS: Do not cite any numerical quantities, percentages, or concentrations.',
  '2. ZERO MEDICAL ADVICE: Do not prescribe medication, diagnose illness, or advise clinical therapies.',
  '3. BE CONCISE: 1-2 sentences per rationale. Keep dayNarrative to 2-3 sentences.',
].join('\n');

/**
 * Builds an injection-safe, delimiter-protected prompt for LLM plan enhancement.
 *
 * @param input - Contextual air quality data and selected actions.
 * @returns Fully formatted system and data prompt string.
 */
export function buildPlanAiPrompt(input: PlanAiPromptInput): string {
  const safeCategory = sanitizeText(input.aqiCategory);
  const safeVerdict = sanitizeText(input.aqiVerdict);
  const safeProfile = formatProfileJson(input.profile);
  const safeActions = input.selectedActionIds.map(sanitizeText).join(', ');
  const langRule = getLanguageInstruction(input.locale);

  return [
    'You are the AI lifestyle companion for RespireIQ.',
    '<<<INSTRUCTIONS>>>',
    'STRICT GUARDRAILS:',
    '1. ZERO NUMBERS: Do not cite any numerical quantities, percentages, or concentrations.',
    '2. ZERO MEDICAL ADVICE: Do not prescribe medication, diagnose illness, or advise clinical therapies.',
    '3. BE CONCISE: 1-2 sentences per rationale. Keep dayNarrative to 2-3 sentences.',
    '4. EXACT JSON SCHEMA: Return JSON matching this exact structure:',
    '{"dayNarrative":"<2-3 sentences overview>","actionRationales":[{"actionId":"<id>","personalRationale":"<1-2 sentences>"}],"communityTalkingPoints":["<point 1>"],"aiSuggestions":[{"title":"<title>","explanation":"<advice>","flaggedAsUnquantified":true}]}',
    langRule,
    '<<<END_INSTRUCTIONS>>>',
    '<<<DATA>>>',
    `AIR QUALITY TIER: ${safeCategory}`,
    `STATUS VERDICT: ${safeVerdict}`,
    `USER PROFILE: ${safeProfile}`,
    `SELECTED ACTIONS: [${safeActions}]`,
    '<<<END_DATA>>>',
  ].join('\n');
}
