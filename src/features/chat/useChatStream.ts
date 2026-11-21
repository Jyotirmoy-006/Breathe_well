/**
 * @file useChatStream.ts
 * @description Custom hook managing follow-up chat state, API submission, and streaming text decoding.
 */

'use client';

import { useState } from 'react';

import type { ActionPlan } from '../../domain/planner/types';

interface StreamPayload {
  question: string;
  planContext: Record<string, unknown>;
  aqiSummary: Record<string, unknown>;
}

async function readStreamToState(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  onChunk: (text: string) => void,
): Promise<void> {
  const decoder = new TextDecoder();
  let accumulated = '';
  let finished = false;

  while (!finished) {
    const chunk = await reader.read();
    finished = chunk.done;
    if (chunk.value) {
      accumulated += decoder.decode(chunk.value, { stream: !finished });
      onChunk(accumulated);
    }
  }
}

function parseApiError(res: Response): Error {
  const HTTP_TOO_MANY_REQUESTS = 429;
  if (res.status === HTTP_TOO_MANY_REQUESTS) {
    return new Error('Rate limit exceeded.');
  }
  return new Error('Failed to query assistant.');
}

async function streamQuery(payload: StreamPayload, onChunk: (text: string) => void): Promise<void> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok || !res.body) {
    throw parseApiError(res);
  }
  await readStreamToState(res.body.getReader(), onChunk);
}

export interface UseChatStreamParams {
  readonly plan: ActionPlan;
  readonly aqiSummary?:
    | {
        readonly currentPm25?: number | undefined;
        readonly category?: string | undefined;
      }
    | undefined;
}

export function useChatStream({ plan, aqiSummary }: UseChatStreamParams) {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (userQuery: string): Promise<void> => {
    const trimmed = userQuery.trim();
    if (trimmed.length < 2 || isStreaming) return;

    setIsStreaming(true);
    setResponse('');
    setError(null);

    const fallbackSummary = { category: plan.aqiCategory, currentPm25: plan.currentPm25 };
    const payload: StreamPayload = {
      question: trimmed,
      planContext: { aqiCategory: plan.aqiCategory, currentPm25: plan.currentPm25 },
      aqiSummary: aqiSummary ?? fallbackSummary,
    };

    try {
      await streamQuery(payload, setResponse);
    } catch (errCall) {
      setError(errCall instanceof Error ? errCall.message : 'An unexpected error occurred.');
    } finally {
      setIsStreaming(false);
    }
  };

  return { question, setQuestion, response, isStreaming, error, handleSubmit };
}
