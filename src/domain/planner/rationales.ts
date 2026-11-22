/**
 * @file rationales.ts
 * @description Contextual rationale generator tailored to household dwellings and vulnerable demographics.
 */

import type { AqiCategory } from '@/domain/aqi/constants';
import type { ActionCatalogEntry } from '@/domain/catalog/types';
import type { UserProfile } from '@/domain/profile/types';

function getDwellingRationale(
  action: ActionCatalogEntry,
  profile: UserProfile,
): string | undefined {
  if (action.id === 'home-kitchen-exhaust' && profile.cookingFuel === 'biomass_coal') {
    return 'Crucial exhaust extraction: biomass and solid fuel cooking produce severe indoor particulate spikes.';
  }
  if (action.id === 'home-cross-ventilation-midday') {
    if (profile.homeType === 'apartment') {
      return 'In apartment layouts, open balcony door and corridor draft during peak dispersion.';
    }
    return 'In independent houses, open opposite windward and leeward windows for full cross-ventilation.';
  }
  if (action.id === 'swap-electric-heater-angithi' && profile.heatingMethod === 'wood_angithi') {
    return 'Urgent combustion hazard: replace open biomass or wood angithi to eliminate deadly indoor carbon monoxide.';
  }
  return undefined;
}

function getDemographicRationale(
  action: ActionCatalogEntry,
  profile: UserProfile,
): string | undefined {
  if (profile.children && action.category === 'community') {
    return 'Protects school-going children in the society during high pollution.';
  }
  if (profile.elderly && action.category === 'home') {
    return 'Safeguards vulnerable senior family members in indoor living areas.';
  }
  if (profile.commuteMode === 'two_wheeler' && action.timeBlock === 'commute') {
    return 'Crucial protective barrier against direct roadway vehicular exhaust.';
  }
  return undefined;
}

function generateVulnerableRationale(
  action: ActionCatalogEntry,
  profile: UserProfile,
): string | undefined {
  return getDwellingRationale(action, profile) ?? getDemographicRationale(action, profile);
}

/**
 * Generates an empirical or vulnerable-group-targeted rationale for an intervention.
 *
 * @param action - Catalog entry being evaluated.
 * @param profile - User profile.
 * @param category - Current AQI tier.
 * @returns Human-readable rationale.
 */
export function generateRationale(
  action: ActionCatalogEntry,
  profile: UserProfile,
  category: AqiCategory,
): string {
  const vulnerable = generateVulnerableRationale(action, profile);
  if (vulnerable) {
    return vulnerable;
  }
  if (category === 'Severe' || category === 'Very Poor') {
    return `Priority measure for ${category} air quality: ${action.coefficients.basis}.`;
  }
  return `Targeted mitigation: ${action.coefficients.basis}.`;
}
