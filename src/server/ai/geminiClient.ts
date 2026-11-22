/**
 * @file geminiClient.ts
 * @description Server-side Gemini client using @google/genai SDK with retry and schema validation.
 * Enforces total AI deadline <= 10s, single retry on 429/503 status, JSON schema parsing, and guardrail enforcement.
 */

import { GoogleGenAI } from '@google/genai';

import { PLAN_SYSTEM_INSTRUCTION } from '@/domain/ai/prompt';
import { getStructuredAiResponseJsonSchema, validateAiResponse } from '@/domain/ai/schema';
import type { StructuredAiResponse } from '@/domain/ai/schema';
import { err, ok } from '@/domain/result';
import type { Result } from '@/domain/result';
import { env } from '@/server/env';
import { logger } from '@/server/logger';

import { handleGeminiError, isTransientError } from './geminiErrors';
import type { GeminiErrorCode } from './geminiErrors';

export type { GeminiErrorCode } from './geminiErrors';

/** Total maximum deadline in milliseconds across all attempts including backoff: 10 seconds. */
export const TOTAL_AI_DEADLINE_MS = 10_000;

/** Timeout in milliseconds for an individual Gemini API call attempt: 9.5 seconds. */
export const PER_ATTEMPT_TIMEOUT_MS = 9_500;

/** Exponential backoff delay for transient retries: 1 second. */
export const RETRY_DELAY_MS = 1_000;

const MEDICAL_TERMS = ['prescribe', 'diagnose', 'diagnosis', 'dosage', 'milligram', 'antibiotic'];

function checkGuardrails(response: StructuredAiResponse): boolean {
  const combined = [
    response.dayNarrative,
    ...response.actionRationales.map((r) => r.personalRationale),
    ...response.communityTalkingPoints,
  ]
    .join(' ')
    .toLowerCase();

  for (const term of MEDICAL_TERMS) {
    if (combined.includes(term)) {
      return false;
    }
  }
  return true;
}

async function executeSdkCall(
  client: GoogleGenAI,
  prompt: string,
  signal: AbortSignal,
): Promise<string> {
  const response = await client.models.generateContent({
    model: env.GEMINI_MODEL,
    contents: prompt,
    config: {
      systemInstruction: PLAN_SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
      responseJsonSchema: getStructuredAiResponseJsonSchema(),
      thinkingConfig: { thinkingBudget: 0 },
      abortSignal: signal,
    },
  });
  return response.text ?? '';
}

async function callWithTimeout(
  client: GoogleGenAI,
  prompt: string,
  timeoutMs: number,
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort(new Error('GEMINI_TIMEOUT'));
  }, timeoutMs);

  try {
    return await executeSdkCall(client, prompt, controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

async function executeWithRetry(client: GoogleGenAI, prompt: string): Promise<string> {
  const deadline = Date.now() + TOTAL_AI_DEADLINE_MS;
  try {
    const remainingFirst = Math.min(PER_ATTEMPT_TIMEOUT_MS, Math.max(0, deadline - Date.now()));
    return await callWithTimeout(client, prompt, remainingFirst);
  } catch (firstError) {
    if (isTransientError(firstError)) {
      logger.warn('Transient Gemini failure, retrying once...', { error: firstError });
      const delayMs = Math.min(RETRY_DELAY_MS, Math.max(0, deadline - Date.now()));
      await new Promise((res) => {
        setTimeout(res, delayMs);
      });
      const remainingSecond = Math.min(PER_ATTEMPT_TIMEOUT_MS, Math.max(0, deadline - Date.now()));
      return await callWithTimeout(client, prompt, remainingSecond);
    }
    throw firstError;
  }
}

function parseAndValidateResponse(rawText: string): Result<StructuredAiResponse, GeminiErrorCode> {
  const parsedJson: unknown = JSON.parse(rawText.trim());

  const validationResult = validateAiResponse(parsedJson);
  if (!validationResult.ok) {
    logger.warn('Gemini response failed schema validation', { error: validationResult.error });
    return err('SCHEMA_VALIDATION_ERROR');
  }

  if (!checkGuardrails(validationResult.value)) {
    logger.warn('Gemini response violated medical advice guardrail');
    return err('GUARDRAIL_VIOLATION');
  }

  return ok(validationResult.value);
}

/**
 * Requests structured lifestyle guidance from Gemini with safety guards and schema validation.
 *
 * @param prompt - Delimiter-protected, sanitized prompt.
 * @returns Result containing validated StructuredAiResponse or typed error code.
 */
export async function requestGeminiPersonalization(
  prompt: string,
): Promise<Result<StructuredAiResponse, GeminiErrorCode>> {
  if (!env.GEMINI_API_KEY) {
    return err('AI_NOT_CONFIGURED');
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: env.GEMINI_API_KEY,
      httpOptions: { apiVersion: 'v1beta' },
    });
    const rawText = await executeWithRetry(ai, prompt);
    return parseAndValidateResponse(rawText);
  } catch (error) {
    return handleGeminiError(error);
  }
}
