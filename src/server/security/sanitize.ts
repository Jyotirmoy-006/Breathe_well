/**
 * @file sanitize.ts
 * @description Input sanitization and hostile prompt injection defense utilities.
 * Re-exports core sanitizers from domain to preserve architecture boundary.
 */

export {
  stripNonPrintable,
  escapeHtml,
  detectPromptInjection,
  sanitizeQuery,
  sanitizePromptText,
} from '@/domain/sanitize';
