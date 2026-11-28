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

function handlePrimitive(schema: z.ZodType): Record<string, unknown> | undefined {
  if (schema instanceof z.ZodString) return { type: 'string' };
  if (schema instanceof z.ZodNumber) return { type: 'number' };
  if (schema instanceof z.ZodBoolean) return { type: 'boolean' };
  if (schema instanceof z.ZodLiteral) return { type: typeof schema.value, enum: [schema.value] };
  return undefined;
}

function handleObjectShape(shape: Record<string, z.ZodType>): {
  properties: Record<string, unknown>;
  required: string[];
} {
  const properties: Record<string, unknown> = {};
  const required: string[] = [];
  for (const [key, field] of Object.entries(shape)) {
    properties[key] = deriveJsonSchema(field);
    if (!(field instanceof z.ZodOptional) && !(field instanceof z.ZodDefault)) {
      required.push(key);
    }
  }
  return { properties, required };
}

/**
 * Derives a JSON schema definition directly from a Zod schema tree.
 */
export function deriveJsonSchema(schema: z.ZodType): Record<string, unknown> {
  const prim = handlePrimitive(schema);
  if (prim) return prim;
  if (schema instanceof z.ZodOptional) {
    return deriveJsonSchema((schema as z.ZodOptional<z.ZodType>).unwrap());
  }
  if (schema instanceof z.ZodDefault) {
    return deriveJsonSchema((schema as z.ZodDefault<z.ZodType>).unwrap());
  }
  if (schema instanceof z.ZodArray) {
    return { type: 'array', items: deriveJsonSchema((schema as z.ZodArray<z.ZodType>).element) };
  }
  if (schema instanceof z.ZodObject) {
    const { properties, required } = handleObjectShape(schema.shape);
    const res: Record<string, unknown> = { type: 'object', properties };
    if (required.length > 0) {
      res.required = required;
    }
    return res;
  }
  return {};
}

/**
 * Returns the derived JSON schema for structured AI responses.
 */
export function getStructuredAiResponseJsonSchema(): Record<string, unknown> {
  return deriveJsonSchema(structuredAiResponseSchema);
}
