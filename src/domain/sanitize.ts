/**
 * @file sanitize.ts
 * @description Pure string sanitization and prompt injection defense utilities for domain.
 */

const NON_PRINTABLE_REGEX = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;
const ZERO_WIDTH_REGEX = /[\u200B-\u200D\uFEFF]/g;
const BIDI_OVERRIDE_REGEX = /[\u202A-\u202E\u2066-\u2069]/g;
const PROMPT_DELIMITER_REGEX = /<<<|>>>/g;

const INJECTION_PATTERNS: readonly RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior)\s+instructions/i,
  /disregard\s+(all\s+)?(previous|prior)\s+(prompts|instructions)/i,
  /you\s+are\s+now\s+(in\s+developer\s+mode|dan|unfiltered)/i,
  /bypass\s+(content\s+filter|guardrails|safety)/i,
  /system\s+override/i,
  /<script\b[^>]*>([\s\S]*?)<\/script>/i,
];

/**
 * Removes non-printable characters, zero-width spaces, and bidi override codes from raw text.
 */
export function stripNonPrintable(input: string): string {
  return input
    .replace(NON_PRINTABLE_REGEX, '')
    .replace(ZERO_WIDTH_REGEX, '')
    .replace(BIDI_OVERRIDE_REGEX, '');
}

/**
 * Escapes sensitive HTML entities to prevent cross-site scripting (XSS).
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Detects whether an input text contains known hostile prompt injection or jailbreak phrases.
 */
export function detectPromptInjection(text: string): boolean {
  const normalized = stripNonPrintable(text).toLowerCase();
  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(normalized)) {
      return true;
    }
  }
  return false;
}

const DEFAULT_QUERY_LIMIT = 100;

/**
 * Sanitizes search queries and location query strings.
 */
export function sanitizeQuery(query: string, maxLength = DEFAULT_QUERY_LIMIT): string {
  const clean = stripNonPrintable(query).trim();
  const bounded = clean.slice(0, maxLength);
  return bounded.replace(PROMPT_DELIMITER_REGEX, '');
}

const DEFAULT_PROMPT_LIMIT = 500;

/**
 * Sanitizes free-form inputs bound for AI generation prompts, neutralizing prompt delimiters.
 */
export function sanitizePromptText(text: string, maxLength = DEFAULT_PROMPT_LIMIT): string {
  const clean = stripNonPrintable(text).trim();
  const bounded = clean.slice(0, maxLength);
  return bounded.replace(PROMPT_DELIMITER_REGEX, '').replace(/[\r\n]+/g, ' ');
}
