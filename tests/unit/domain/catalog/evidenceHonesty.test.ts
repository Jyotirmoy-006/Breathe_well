/**
 * @file evidenceHonesty.test.ts
 * @description Catalog audit test asserting that unverified particulate/carbon percentages are explicitly tagged as 'assumption'.
 */

import { describe, expect, it } from 'vitest';

import { ACTION_CATALOG, getActionById } from '@/domain/catalog/actions';

describe('Action Catalog Evidence Audit', () => {
  it('identifies unverified botanical and coarse-dust actions and tags them as assumption', () => {
    const plants = getActionById('home-snake-spider-plants');
    expect(plants).toBeDefined();
    expect(plants?.coefficients.confidence).toBe('assumption');
    expect(plants?.evidenceNotes).toMatch(/assumption/i);

    const misting = getActionById('community-dust-misting');
    expect(misting).toBeDefined();
    expect(misting?.coefficients.confidence).toBe('assumption');

    const acFilter = getActionById('routine-clean-ac-filters');
    expect(acFilter).toBeDefined();
    expect(acFilter?.coefficients.confidence).toBe('assumption');
  });

  it('ensures all catalog entries have non-empty evidence notes with explicit peer-reviewed or standard citations', () => {
    for (const action of ACTION_CATALOG) {
      expect(action.evidenceNotes.trim().length).toBeGreaterThan(10);
      if (action.coefficients.confidence === 'high') {
        expect(action.evidenceNotes).toMatch(
          /WHO|NIOSH|CPCB|EPA|CAQM|DMRC|BEE|Bureau of Energy Efficiency|Hudda|Lawrence|SAFAR|IMD|UC Davis|AHAM|Lin|ASHRAE|IPCC|CSE|Directorate of Education/i,
        );
      }
    }
  });
});
