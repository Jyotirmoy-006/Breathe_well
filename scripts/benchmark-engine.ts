/**
 * @file benchmark-engine.ts
 * @description Benchmark script running 1,000 iterations of pure planner engine.
 */

import { performance } from 'node:perf_hooks';
import { generatePlan } from '../src/domain/planner/engine';
import { createPm25UgM3 } from '../src/domain/types';
import type { UserProfile } from '../src/domain/profile/types';

const sampleProfiles: UserProfile[] = [
  {
    householdSize: 4,
    children: true,
    elderly: false,
    sensitiveGroup: false,
    homeType: 'apartment',
    commuteMode: 'metro_bus',
    cookingFuel: 'lpg_induction',
    heatingMethod: 'electric_heater',
    hasAirPurifier: false,
    budget: 'low',
  },
  {
    householdSize: 2,
    children: false,
    elderly: true,
    sensitiveGroup: true,
    homeType: 'independent',
    commuteMode: 'walk_cycle',
    cookingFuel: 'biomass_coal',
    heatingMethod: 'wood_angithi',
    hasAirPurifier: true,
    budget: 'flexible',
  },
  {
    householdSize: 1,
    children: false,
    elderly: false,
    sensitiveGroup: false,
    homeType: 'hostel',
    commuteMode: 'two_wheeler',
    cookingFuel: 'electric',
    heatingMethod: 'none',
    hasAirPurifier: false,
    budget: 'free',
  },
];

const samplePm25Values = [15, 45, 95, 180, 290, 420];

const durations: number[] = [];
const tStart = performance.now();

for (let i = 0; i < 1000; i++) {
  const profile = sampleProfiles[i % sampleProfiles.length];
  const pm25Value = samplePm25Values[i % samplePm25Values.length] ?? 50;
  if (!profile) {
    continue;
  }
  const pm25 = createPm25UgM3(pm25Value);
  const t0 = performance.now();
  generatePlan(profile, pm25);
  const t1 = performance.now();
  durations.push(t1 - t0);
}

const tTotal = performance.now() - tStart;
const mean = durations.reduce((a, b) => a + b, 0) / durations.length;
const max = Math.max(...durations);
const min = Math.min(...durations);

console.log(
  JSON.stringify({
    iterations: 1000,
    totalTimeMs: Number(tTotal.toFixed(2)),
    perRunMeanMs: Number(mean.toFixed(4)),
    perRunMaxMs: Number(max.toFixed(4)),
    perRunMinMs: Number(min.toFixed(4)),
  }),
);
