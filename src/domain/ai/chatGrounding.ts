/**
 * @file chatGrounding.ts
 * @description Grounding verification routines for generative and deterministic chat responses.
 * Enforces that cited actions exist in the catalog and numerical claims stem from plan data or CPCB standards.
 */

import type { ActionCatalogEntry } from '@/domain/catalog/types';

/** Unvetted or hazardous interventions that must never be cited without catalog qualification. */
const DISALLOWED_INTERVENTION_KEYWORDS: readonly string[] = [
  'ultraviolet',
  'uv-c',
  'ozone',
  'ionizer',
  'hydroxyl',
  'corona discharge',
  'fogging',
  'smog cannon',
];

export interface ActionCitationVerification {
  readonly isGrounded: boolean;
  readonly citedActionIds: readonly string[];
  readonly unknownCitations: readonly string[];
}

export interface NumericalGroundingVerification {
  readonly valid: boolean;
  readonly ungroundedNumbers: readonly number[];
}

function findDisallowedCitations(text: string): string[] {
  const lower = text.toLowerCase();
  return DISALLOWED_INTERVENTION_KEYWORDS.filter((keyword) => lower.includes(keyword));
}

interface SynonymRule {
  readonly pattern: RegExp;
  readonly actionId: string;
}

const SYNONYM_RULES: readonly SynonymRule[] = [
  { pattern: /corsi-rosenthal|box fan|filtration/i, actionId: 'home-diy-box-fan-hepa' },
  { pattern: /n95|respirator|ffp2/i, actionId: 'routine-n95-commute' },
  { pattern: /mopping|damp mop/i, actionId: 'routine-wet-mopping' },
  { pattern: /ventilat|windows|sealed/i, actionId: 'routine-seal-windows' },
  { pattern: /exertion|outdoor/i, actionId: 'routine-midday-exercise' },
];

function findCatalogMatches(lowerText: string, catalog: readonly ActionCatalogEntry[]): string[] {
  return catalog
    .filter(
      (a) => lowerText.includes(a.title.toLowerCase()) || lowerText.includes(a.id.toLowerCase()),
    )
    .map((a) => a.id);
}

function findSynonymMatches(text: string): string[] {
  return SYNONYM_RULES.filter((rule) => rule.pattern.test(text)).map((rule) => rule.actionId);
}

function findMatchingCatalogActions(
  text: string,
  catalog: readonly ActionCatalogEntry[],
): string[] {
  const direct = findCatalogMatches(text.toLowerCase(), catalog);
  const synonyms = findSynonymMatches(text);
  return Array.from(new Set([...direct, ...synonyms]));
}

/**
 * Asserts that all action references within a chat text correspond to vetted catalog interventions.
 *
 * @param responseText - Raw text response from the assistant.
 * @param catalog - Validated action catalog entries.
 * @returns Verification summary with matched action IDs and any disallowed citations.
 */
export function verifyChatActionCitations(
  responseText: string,
  catalog: readonly ActionCatalogEntry[],
): ActionCitationVerification {
  const disallowed = findDisallowedCitations(responseText);
  const matchedActions = findMatchingCatalogActions(responseText, catalog);
  const isGrounded = disallowed.length === 0 && matchedActions.length > 0;

  return {
    isGrounded,
    citedActionIds: matchedActions,
    unknownCitations: disallowed,
  };
}

const CLEAN_ID_REGEX = /\b(?:N95|FFP2|KN95|MERV-?13|PM2\.5|PM10)\b/gi;
const EXTRACT_NUMBERS_REGEX = /(?<![a-zA-Z])\b\d+(?:\.\d+)?\b/g;

/**
 * Extracts factual numerical quantities from chat text while excluding product model codes.
 *
 * @param text - Input response text.
 * @returns Array of unique numerical values.
 */
export function extractChatNumbers(text: string): number[] {
  const stripped = text.replace(CLEAN_ID_REGEX, ' ');
  const matches = stripped.match(EXTRACT_NUMBERS_REGEX);
  if (!matches) {
    return [];
  }
  const parsed = matches.map((m) => Number.parseFloat(m)).filter((n) => !Number.isNaN(n));
  return Array.from(new Set(parsed));
}

/**
 * Asserts that all statistical or concentration numbers cited in a chat response
 * are grounded in the user's active plan or known CPCB standards.
 *
 * @param responseText - Raw response text.
 * @param allowedNumbers - Numbers explicitly present in plan context or standards.
 * @returns Verification result listing any ungrounded numerical claims.
 */
export function verifyChatNumericalGrounding(
  responseText: string,
  allowedNumbers: readonly number[],
): NumericalGroundingVerification {
  const numbers = extractChatNumbers(responseText);
  const allowedSet = new Set(allowedNumbers);
  const ungrounded = numbers.filter((n) => !allowedSet.has(n));

  return {
    valid: ungrounded.length === 0,
    ungroundedNumbers: ungrounded,
  };
}
