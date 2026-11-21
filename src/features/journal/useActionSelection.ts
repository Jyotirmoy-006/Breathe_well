/**
 * @file useActionSelection.ts
 * @description Hook managing user selected action IDs for What-If impact simulation and plan filtering.
 */

'use client';

import { useMemo, useState } from 'react';

import { getAllActions } from '../../domain/catalog/actions';

export function useActionSelection() {
  const allActions = useMemo(() => getAllActions(), []);
  const [selectedActionIds, setSelectedActionIds] = useState<ReadonlySet<string>>(
    () => new Set(allActions.map((a) => a.id)),
  );

  const toggleAction = (id: string): void => {
    setSelectedActionIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAllActions = (): void => {
    setSelectedActionIds(new Set(allActions.map((a) => a.id)));
  };

  const deselectAllActions = (): void => {
    setSelectedActionIds(new Set());
  };

  return {
    allActions,
    selectedActionIds,
    toggleAction,
    selectAllActions,
    deselectAllActions,
  };
}
