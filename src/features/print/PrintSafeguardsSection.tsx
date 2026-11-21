/**
 * @file PrintSafeguardsSection.tsx
 * @description Printed cheat-sheet essential home air safeguards and contact details.
 */

import type React from 'react';

export function PrintSafeguardsSection(): React.JSX.Element {
  return (
    <>
      <div className="space-y-1">
        <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5">
          2. Essential Home Air Safeguards
        </h2>
        <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
          <li>Seal main exterior door bottom gaps with damp rolled towels or weatherstrips.</li>
          <li>Zero indoor burning: avoid incense (agarbatti), mosquito coils, or dhoop.</li>
          <li>Always run kitchen exhaust during cooking; cover pans to suppress oil mist.</li>
          <li>Do not dry sweep or vacuum without HEPA exhaust; damp mop floors instead.</li>
        </ul>
      </div>

      <div className="space-y-1 pt-1">
        <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5">
          3. Emergency Contacts & Medical Assistance
        </h2>
        <div className="grid grid-cols-2 gap-3 text-[11px] pt-1">
          <div>Family Doctor / Pediatrician: ___________________________________</div>
          <div>Nearest 24/7 Hospital Emergency: _________________________________</div>
          <div>
            National Emergency Helpline: <strong>112</strong>
          </div>
          <div>
            Ambulance Helpline: <strong>102 / 108</strong>
          </div>
        </div>
      </div>
    </>
  );
}
