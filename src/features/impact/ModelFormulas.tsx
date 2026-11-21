/**
 * @file ModelFormulas.tsx
 * @description Narrative and formulas explaining multiplicative reduction and additive carbon offsets.
 */

import type React from 'react';

import { MultiplicativeFormula } from './MultiplicativeFormula';

export function ModelFormulas(): React.JSX.Element {
  return (
    <>
      <MultiplicativeFormula />

      <section className="space-y-1.5">
        <h4 className="font-bold text-stone-900 dark:text-stone-100">
          2. 85% Physical Exposure Ceiling
        </h4>
        <p>
          Real-world epidemiological studies confirm that imperfect facial mask seals, transient
          doorway infiltration, and inevitable brief outdoor exposure establish an empirical
          protection limit of 85%.
        </p>
      </section>

      <section className="space-y-1.5">
        <h4 className="font-bold text-stone-900 dark:text-stone-100">
          3. Additive Carbon Footprint Reductions
        </h4>
        <p>
          Carbon emissions savings from replacing motor vehicle trips with transit or cycling, and
          swapping biomass heating for electric appliances, are mutually exclusive combustion
          offsets summed additively in kilograms of CO₂ equivalent (kg CO₂e).
        </p>
      </section>
    </>
  );
}
