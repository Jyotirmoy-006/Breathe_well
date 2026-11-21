/**
 * @file MultiplicativeFormula.tsx
 * @description Narrative detailing the multiplicative non-double-counting exposure formula.
 */

import type React from 'react';

export function MultiplicativeFormula(): React.JSX.Element {
  return (
    <section className="space-y-1.5">
      <h4 className="font-bold text-stone-900 dark:text-stone-100">
        1. Multiplicative Non-Double-Counting Formula
      </h4>
      <p>
        When combining multiple protective measures (e.g. wearing an N95 mask AND running a HEPA
        filter indoors), their percentage reductions are never added directly. Instead, they operate
        multiplicatively:
      </p>
      <div className="p-3 rounded-lg bg-stone-100 dark:bg-stone-800 font-mono text-xs text-stone-900 dark:text-stone-100">
        R_combined = 1 - ∏(1 - r_i)
      </div>
      <p className="text-[11px] text-stone-600 dark:text-stone-400">
        Example: Two interventions each providing 50% protection result in 1 - (1 - 0.5)(1 - 0.5) =
        75% reduction, not 100%.
      </p>
    </section>
  );
}
