/**
 * @file ChatResponseDisplay.tsx
 * @description Accessible live status region presenting streaming responses or errors.
 */

import type React from 'react';

export interface ChatResponseDisplayProps {
  readonly response: string;
  readonly isStreaming: boolean;
  readonly error: string | null;
}

export function ChatResponseDisplay({
  response,
  isStreaming,
  error,
}: ChatResponseDisplayProps): React.JSX.Element {
  return (
    <>
      {error && (
        <div
          role="alert"
          className="p-3 text-xs rounded bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-900"
        >
          {error}
        </div>
      )}

      {(response || isStreaming) && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 rounded-md border border-[#1A5341]/20 dark:border-[#2DD4BF]/20 bg-white/80 dark:bg-stone-800/80 text-sm leading-relaxed text-stone-800 dark:text-stone-200"
        >
          <div className="flex items-center gap-2 mb-2 text-xs font-mono text-[#1A5341] dark:text-[#2DD4BF]">
            <span className="font-semibold">Assistant Response:</span>
            {isStreaming && <span className="animate-pulse">● generating…</span>}
          </div>
          <p className="whitespace-pre-line">{response}</p>
        </div>
      )}
    </>
  );
}
