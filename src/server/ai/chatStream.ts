/**
 * @file chatStream.ts
 * @description Streaming orchestrator for grounded follow-up chat Q&A using @google/genai.
 * Returns a ReadableStream of text chunks with deterministic guardrail and offline fallbacks.
 */

import { GoogleGenAI } from '@google/genai';

import {
  generateDeterministicChatAnswer,
  isMedicalAdviceQuestion,
  MEDICAL_REFUSAL_TEXT,
} from '@/domain/ai/chatGuardrail';
import { buildGroundedChatPrompt } from '@/domain/ai/chatPrompt';
import type { GroundedChatPromptInput } from '@/domain/ai/chatPrompt';
import { computeCpcbCategory } from '@/domain/aqi/category';
import { createPm25UgM3 } from '@/domain/types';
import { env } from '@/server/env';
import { logger } from '@/server/logger';

/**
 * Creates a standard Web ReadableStream emitting the provided plain text.
 *
 * @param text - The string content to stream.
 * @returns ReadableStream of encoded bytes.
 */
export function createTextStream(text: string): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(text));
      controller.close();
    },
  });
}

async function streamFromGemini(
  apiKey: string,
  prompt: string,
  fallbackText: string,
): Promise<ReadableStream<Uint8Array>> {
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { apiVersion: 'v1beta' },
  });
  const encoder = new TextEncoder();

  try {
    const streamResult = await ai.models.generateContentStream({
      model: env.GEMINI_MODEL,
      contents: prompt,
    });

    return new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of streamResult) {
            if (chunk.text) {
              controller.enqueue(encoder.encode(chunk.text));
            }
          }
          controller.close();
        } catch (streamError) {
          logger.warn('Stream interrupted, emitting fallback', { error: streamError });
          controller.enqueue(encoder.encode(`\n${fallbackText}`));
          controller.close();
        }
      },
    });
  } catch (error) {
    logger.warn('Gemini stream initialization failed, using fallback', { error });
    return createTextStream(fallbackText);
  }
}

const DEFAULT_CHAT_PM25 = 150;

export async function streamChatResponse(
  input: GroundedChatPromptInput,
): Promise<ReadableStream<Uint8Array>> {
  const { question } = input;

  if (isMedicalAdviceQuestion(question)) {
    logger.info('Medical advice question blocked by guardrail', { question });
    return createTextStream(MEDICAL_REFUSAL_TEXT);
  }

  const pm25Value = input.currentPm25 ?? DEFAULT_CHAT_PM25;
  const aqiCategory = computeCpcbCategory(createPm25UgM3(pm25Value));
  const fallback = generateDeterministicChatAnswer(question, aqiCategory);

  if (!env.GEMINI_API_KEY) {
    return createTextStream(fallback);
  }

  const prompt = buildGroundedChatPrompt(input);
  return streamFromGemini(env.GEMINI_API_KEY, prompt, fallback);
}
