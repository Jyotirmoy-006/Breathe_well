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
        <div className="p-4 rounded-md border border-primary/20 bg-card text-card-foreground text-sm leading-relaxed">
          <div className="flex items-center gap-2 mb-2 text-xs font-mono text-primary">
            <span className="font-semibold">Assistant Response:</span>
            {isStreaming && <span className="animate-pulse">● generating…</span>}
          </div>
          <p className="whitespace-pre-line" aria-hidden={isStreaming}>
            {response}
          </p>
          <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
            {isStreaming ? 'Assistant is generating answer…' : response}
          </div>
        </div>
      )}
    </>
  );
}
