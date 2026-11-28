/**
 * @file chatDomain.test.ts
 * @description Unit tests for chatGuardrail and chatPrompt domain functions.
 */

import { describe, expect, it } from 'vitest';

import {
  generateDeterministicChatAnswer,
  isMedicalAdviceQuestion,
  MEDICAL_REFUSAL_TEXT,
} from '@/domain/ai/chatGuardrail';
import { buildGroundedChatPrompt } from '@/domain/ai/chatPrompt';

describe('chatGuardrail', () => {
  it('detects medical advice queries with prescription or dosage keywords', () => {
    expect(isMedicalAdviceQuestion('What dosage of cetirizine should I take?')).toBe(true);
    expect(isMedicalAdviceQuestion('Can you prescribe antibiotics for my cough?')).toBe(true);
    expect(isMedicalAdviceQuestion('How many milligram of paracetamol?')).toBe(true);
    expect(isMedicalAdviceQuestion('Please diagnose my bronchitis')).toBe(true);
    expect(isMedicalAdviceQuestion('Can you give me a remedy for asthma?')).toBe(true);
  });

  it('allows non-medical lifestyle and environmental questions', () => {
    expect(isMedicalAdviceQuestion('Is it safe for my child to play outdoors?')).toBe(false);
    expect(isMedicalAdviceQuestion('How do I clean my DIY box fan filter?')).toBe(false);
    expect(isMedicalAdviceQuestion('What is the best time to ventilate?')).toBe(false);
    expect(isMedicalAdviceQuestion('How do I secure the window against dust?')).toBe(false);
    expect(isMedicalAdviceQuestion('Can I use a pillow to block the door draft?')).toBe(false);
    expect(isMedicalAdviceQuestion('How to clean up a water spill near the purifier?')).toBe(false);
  });

  it('prioritizes mask guidance when query contains both mask and outdoor keywords', () => {
    const answer = generateDeterministicChatAnswer(
      'Which mask should I wear when going outdoor?',
      'Severe',
    );
    expect(answer).toContain('N95, FFP2');
    expect(answer).not.toContain('outdoor physical exertion for children');
  });

  it('generates grounded deterministic answers across all supported query categories and AQI tiers', () => {
    // Child / outdoor query
    expect(generateDeterministicChatAnswer('outdoor play for child', 'Severe')).toContain(
      'outdoor physical exertion for children should be strictly avoided',
    );
    expect(generateDeterministicChatAnswer('outdoor play for child', 'Poor')).toContain(
      'Outdoor activity for children should be curtailed',
    );
    expect(generateDeterministicChatAnswer('outdoor play for child', 'Good')).toContain(
      'Air quality is within acceptable bounds',
    );

    // Filter maintenance query
    expect(generateDeterministicChatAnswer('How to maintain my air purifier filter?')).toContain(
      'Corsi-Rosenthal box',
    );

    // Mask query
    expect(generateDeterministicChatAnswer('Which mask should I wear?')).toContain('N95, FFP2');

    // Default query
    expect(generateDeterministicChatAnswer('What should I do today?', 'Very Poor')).toContain(
      'Based on your personalized plan for Very Poor air quality',
    );
  });

  it('exports valid standard medical refusal text', () => {
    expect(MEDICAL_REFUSAL_TEXT).toContain('not a medical doctor');
    expect(MEDICAL_REFUSAL_TEXT).toContain('cannot provide medical advice');
  });
});

describe('chatPrompt', () => {
  it('builds grounded prompt with rebuilt plan actions and PM2.5 grounding', () => {
    const prompt = buildGroundedChatPrompt({
      question: 'When should I open windows?',
      currentPm25: 350,
      actionIds: ['home-diy-box-fan-hepa', 'home-cross-ventilation-midday'],
    });

    expect(prompt).toContain('RespireIQ Follow-up Assistant');
    expect(prompt).toContain('STRICT GROUNDING & SAFETY RULES:');
    expect(prompt).toContain('When should I open windows?');
    expect(prompt).toContain('CURRENT_AIR_QUALITY: PM2.5 350 µg/m³ (Severe)');
    expect(prompt).toContain('ACTIONS_IN_PLAN:');
    expect(prompt).toContain('DIY Corsi-Rosenthal box fan air cleaner');
  });

  it('handles empty context gracefully and includes locale language instruction', () => {
    const englishPrompt = buildGroundedChatPrompt({
      question: 'General question?',
      locale: 'en',
    });
    expect(englishPrompt).toContain('5. LANGUAGE: Respond in English.');
    expect(englishPrompt).toContain('General question?');

    const hindiPrompt = buildGroundedChatPrompt({
      question: 'मुझे क्या करना चाहिए?',
      locale: 'hi',
    });
    expect(hindiPrompt).toContain('5. LANGUAGE: Respond strictly in Hindi (हिंदी)');

    const bengaliPrompt = buildGroundedChatPrompt({
      question: 'আমি কি করতে পারি?',
      locale: 'bn',
    });
    expect(bengaliPrompt).toContain('5. LANGUAGE: Respond strictly in Bengali (বাংলা)');
  });

  it('formats profile vulnerabilities and handles unknown action ids gracefully', () => {
    const promptWithVulns = buildGroundedChatPrompt({
      question: 'Safeguards for home?',
      profile: {
        householdSize: 4,
        children: true,
        elderly: true,
        sensitiveGroup: true,
        homeType: 'apartment',
        commuteMode: 'metro_bus',
        cookingFuel: 'lpg_induction',
        heatingMethod: 'electric_heater',
        hasAirPurifier: true,
        budget: 'flexible',
      },
      actionIds: ['unknown-action-id-999'],
    });

    expect(promptWithVulns).toContain('Children present');
    expect(promptWithVulns).toContain('Elderly present');
    expect(promptWithVulns).toContain('Respiratory/Cardiac risk');
    expect(promptWithVulns).toContain('General CPCB winter smog safeguards.');

    const promptNoVulns = buildGroundedChatPrompt({
      question: 'Safeguards for home?',
      profile: {
        householdSize: 2,
        children: false,
        elderly: false,
        sensitiveGroup: false,
        homeType: 'independent',
        commuteMode: 'wfh',
        cookingFuel: 'electric',
        heatingMethod: 'none',
        hasAirPurifier: false,
        budget: 'free',
      },
      actionIds: [],
    });

    expect(promptNoVulns).toContain('Vulnerabilities: None reported');
    expect(promptNoVulns).toContain('General CPCB winter smog safeguards.');
  });
});
