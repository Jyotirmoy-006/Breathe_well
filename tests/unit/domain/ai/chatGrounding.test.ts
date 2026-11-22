/**
 * @file chatGrounding.test.ts
 * @description Grounding verification tests asserting actions and numbers in chat answers originate from catalog and CPCB standards.
 */

import { describe, expect, it } from 'vitest';

import { generateDeterministicChatAnswer } from '@/domain/ai/chatGuardrail';
import {
  extractChatNumbers,
  verifyChatActionCitations,
  verifyChatNumericalGrounding,
} from '@/domain/ai/chatGrounding';
import { ACTION_CATALOG } from '@/domain/catalog/actions';

describe('Chat Grounding Verification', () => {
  const sampleQueries = [
    'How do I maintain my air purifier filter?',
    'Which mask should I wear?',
    'Is it safe for my child to play outdoors?',
    'What should I do today in Severe air?',
  ];

  it('asserts every action cited in deterministic chat answers is present in the action catalog', () => {
    for (const query of sampleQueries) {
      const answer = generateDeterministicChatAnswer(query, 'Severe');
      const verification = verifyChatActionCitations(answer, ACTION_CATALOG);
      expect(verification.isGrounded).toBe(true);
      expect(verification.citedActionIds.length).toBeGreaterThan(0);
    }
  });

  it('rejects hallucinated actions not found in the action catalog', () => {
    const hallucinatedText =
      'You should install ultraviolet UV-C corona irradiation tubes and ionize the room with ozone generators.';
    const verification = verifyChatActionCitations(hallucinatedText, ACTION_CATALOG);
    expect(verification.isGrounded).toBe(false);
    expect(verification.unknownCitations).toContain('ultraviolet');
  });

  it('asserts all numbers in chat answers are grounded in plan sections, filter maintenance periods, or CPCB standards', () => {
    const allowedContextNumbers = [1, 2, 3, 4, 5, 60, 90, 150, 300, 500];

    for (const query of sampleQueries) {
      const answer = generateDeterministicChatAnswer(query, 'Very Poor');
      const grounding = verifyChatNumericalGrounding(answer, allowedContextNumbers);
      expect(grounding.valid).toBe(true);
      expect(grounding.ungroundedNumbers).toHaveLength(0);
    }
  });

  it('flags ungrounded numerical claims not backed by plan context or standards', () => {
    const hallucinatedStats =
      'This filter eliminates 99.7% of dust and lowers hospital visits by 43% in 14 days.';
    const numbers = extractChatNumbers(hallucinatedStats);
    expect(numbers).toContain(99.7);
    expect(numbers).toContain(43);
    expect(numbers).toContain(14);

    const allowed = [1, 2, 3, 4, 5, 60, 90];
    const grounding = verifyChatNumericalGrounding(hallucinatedStats, allowed);
    expect(grounding.valid).toBe(false);
    expect(grounding.ungroundedNumbers).toContain(99.7);
    expect(grounding.ungroundedNumbers).toContain(43);
  });
});
