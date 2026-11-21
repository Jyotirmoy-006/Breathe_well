/**
 * @file useComboboxNavigation.ts
 * @description Hook managing search state, open state, and keyboard navigation for location combobox.
 */

import type React from 'react';
import { useRef, useState } from 'react';

import type { LocationItem } from './types';
import { useGeocodeSearch } from './useGeocodeSearch';

export interface UseComboboxNavParams {
  readonly onSelectLocation: (item: LocationItem) => void;
}

interface ComboboxKeyContext {
  readonly results: readonly LocationItem[];
  readonly highlightedIndex: number;
  readonly setHighlightedIndex: (idx: (prev: number) => number) => void;
  readonly handleSelect: (item: LocationItem) => void;
  readonly setIsOpen: (open: boolean) => void;
}

function handleComboboxKeyDown(event: React.KeyboardEvent, ctx: ComboboxKeyContext): void {
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    ctx.setHighlightedIndex((prev) => (prev + 1 < ctx.results.length ? prev + 1 : 0));
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    ctx.setHighlightedIndex((prev) => (prev - 1 >= 0 ? prev - 1 : ctx.results.length - 1));
  } else if (event.key === 'Enter') {
    const selected = ctx.results[ctx.highlightedIndex];
    if (selected) {
      event.preventDefault();
      ctx.handleSelect(selected);
    }
  } else if (event.key === 'Escape') {
    event.preventDefault();
    ctx.setIsOpen(false);
  }
}

export function useComboboxNavigation({ onSelectLocation }: UseComboboxNavParams) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const { query, setQuery, results, isLoading, clearResults } = useGeocodeSearch();
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelect = (item: LocationItem): void => {
    onSelectLocation(item);
    setQuery('');
    clearResults();
    setIsOpen(false);
  };

  const handlers = {
    onChange: (val: string): void => {
      setQuery(val);
      setIsOpen(true);
      setHighlightedIndex(0);
    },
    onFocus: (): void => {
      if (results.length > 0) setIsOpen(true);
    },
    onBlur: (e: React.FocusEvent): void => {
      if (!containerRef.current?.contains(e.relatedTarget)) setIsOpen(false);
    },
    onKeyDown: (e: React.KeyboardEvent): void => {
      handleComboboxKeyDown(e, {
        results,
        highlightedIndex,
        setHighlightedIndex,
        handleSelect,
        setIsOpen,
      });
    },
    onSelect: handleSelect,
    onHighlight: setHighlightedIndex,
  };

  return { query, results, isLoading, isOpen, highlightedIndex, containerRef, handlers };
}
