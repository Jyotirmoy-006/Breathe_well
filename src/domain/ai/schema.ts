/**
 * @file schema.ts
 * @description Zod schema and validation for structured GenAI responses.
 */

import { z } from 'zod';

import { err, ok } from '@/domain/result';
import type { Result } from '@/domain/result';

const MIN_TITLE_CHARS = 2;
const MAX_TITLE_CHARS = 150;
const MIN_EXPLANATION_CHARS = 5;
const MAX_EXPLANATION_CHARS = 600;
const MIN_RATIONALE_CHARS = 5;
const MAX_RATIONALE_CHARS = 400;
const MIN_NARRATIVE_CHARS = 10;
const MAX_NARRATIVE_CHARS = 800;
const MIN_TALKING_POINT_CHARS = 5;
const MAX_TALKING_POINT_CHARS = 400;

/**
 * Zod schema for an unquantified AI creative suggestion.
 */
export const aiSuggestionSchema = z.object({
  title: z.string().min(MIN_TITLE_CHARS).max(MAX_TITLE_CHARS),
  explanation: z.string().min(MIN_EXPLANATION_CHARS).max(MAX_EXPLANATION_CHARS),
  flaggedAsUnquantified: z.literal(true).default(true),
});

/**
 * Zod schema for an AI-generated personal rationale for a specific catalog action.
 */
export const actionRationaleSchema = z.object({
  actionId: z.string().min(1),
  personalRationale: z.string().min(MIN_RATIONALE_CHARS).max(MAX_RATIONALE_CHARS),
});

/**
 * Master Zod schema validating structured GenAI plan narrative and advice.
 */
export const structuredAiResponseSchema = z.object({
  dayNarrative: z.string().min(MIN_NARRATIVE_CHARS).max(MAX_NARRATIVE_CHARS),
  actionRationales: z.array(actionRationaleSchema),
  communityTalkingPoints: z.array(
    z.string().min(MIN_TALKING_POINT_CHARS).max(MAX_TALKING_POINT_CHARS),
  ),
  aiSuggestions: z.array(aiSuggestionSchema).default([]),
});

export type StructuredAiResponse = z.infer<typeof structuredAiResponseSchema>;

/**
 * Validates untrusted GenAI JSON outputs against the structured response schema.
 *
 * @param raw - Parsed JSON object from model.
 * @returns Result with validated StructuredAiResponse or formatted error string.
 */
export function validateAiResponse(raw: unknown): Result<StructuredAiResponse, string> {
  const result = structuredAiResponseSchema.safeParse(raw);
  if (!result.success) {
    const errorMsg = result.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    return err(errorMsg);
  }
  return ok(result.data);
}
