/**
 * @file index.ts
 * @description Central export point for AI structured schemas, validators, and prompt builders.
 */

export type { StructuredAiResponse } from './schema';

export {
  aiSuggestionSchema,
  actionRationaleSchema,
  structuredAiResponseSchema,
  validateAiResponse,
  deriveJsonSchema,
  getStructuredAiResponseJsonSchema,
} from './schema';

export type { PlanAiPromptInput } from './prompt';

export { buildPlanAiPrompt, PLAN_SYSTEM_INSTRUCTION } from './prompt';

export {
  extractChatNumbers,
  verifyChatActionCitations,
  verifyChatNumericalGrounding,
} from './chatGrounding';
export type { ActionCitationVerification, NumericalGroundingVerification } from './chatGrounding';
