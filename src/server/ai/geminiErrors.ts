/**
 * @file geminiErrors.ts
 * @description Status-code driven error classification and handling for Gemini AI client.
 */

import type { StructuredAiResponse } from '@/domain/ai/schema';
import { err } from '@/domain/result';
import type { Result } from '@/domain/result';
import { logger } from '@/server/logger';

export type GeminiErrorCode =
  | 'AI_NOT_CONFIGURED'
  | 'GEMINI_TIMEOUT'
  | 'SCHEMA_VALIDATION_ERROR'
  | 'TRANSIENT_ERROR'
  | 'GUARDRAIL_VIOLATION'
  | 'API_ERROR';

interface ErrorWithStatus {
  readonly status?: number;
  readonly statusCode?: number;
}

const HTTP_STATUS_REQUEST_TIMEOUT = 408;
const HTTP_STATUS_TOO_MANY_REQUESTS = 429;
const HTTP_STATUS_SERVER_ERROR = 500;
const HTTP_STATUS_BAD_GATEWAY = 502;
const HTTP_STATUS_UNAVAILABLE = 503;
const HTTP_STATUS_GATEWAY_TIMEOUT = 504;

export function extractStatusCode(error: unknown): number | undefined {
  if (typeof error === 'object' && error !== null) {
    const errObj = error as ErrorWithStatus;
    if (typeof errObj.status === 'number') {
      return errObj.status;
    }
    if (typeof errObj.statusCode === 'number') {
      return errObj.statusCode;
    }
  }
  return undefined;
}

export function isTransientError(error: unknown): boolean {
  const status = extractStatusCode(error);
  if (status !== undefined) {
    return (
      status === HTTP_STATUS_TOO_MANY_REQUESTS ||
      status === HTTP_STATUS_UNAVAILABLE ||
      status === HTTP_STATUS_GATEWAY_TIMEOUT ||
      status === HTTP_STATUS_BAD_GATEWAY ||
      status === HTTP_STATUS_SERVER_ERROR
    );
  }
  return false;
}

export function isTimeoutError(error: unknown): boolean {
  if (
    error instanceof Error &&
    (error.name === 'AbortError' || error.message === 'GEMINI_TIMEOUT')
  ) {
    return true;
  }
  const status = extractStatusCode(error);
  return status === HTTP_STATUS_REQUEST_TIMEOUT || status === HTTP_STATUS_GATEWAY_TIMEOUT;
}

export function handleGeminiError(error: unknown): Result<StructuredAiResponse, GeminiErrorCode> {
  if (isTimeoutError(error)) {
    return err('GEMINI_TIMEOUT');
  }
  if (isTransientError(error)) {
    return err('TRANSIENT_ERROR');
  }
  logger.error('Gemini invocation error', { error });
  return err('API_ERROR');
}
