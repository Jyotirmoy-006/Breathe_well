/**
 * @file ChatInputForm.tsx
 * @description Accessible text input form for querying the follow-up assistant.
 */

import type React from 'react';

export interface ChatInputFormProps {
  readonly question: string;
  readonly onChangeQuestion: (q: string) => void;
  readonly onSubmit: () => void;
  readonly isStreaming: boolean;
}

export function ChatInputForm({
  question,
  onChangeQuestion,
  onSubmit,
  isStreaming,
}: ChatInputFormProps): React.JSX.Element {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="flex gap-2"
    >
      <label htmlFor="chat-query-input" className="sr-only">
        Ask a question about your winter smog plan
      </label>
      <input
        id="chat-query-input"
        type="text"
        value={question}
        onChange={(e) => {
          onChangeQuestion(e.target.value);
        }}
        disabled={isStreaming}
        minLength={2}
        maxLength={300}
        placeholder="Ask a question about your routine, domestic filters, or timing..."
        className="flex-1 px-3.5 py-2 text-sm rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1A5341] dark:focus:ring-[#2DD4BF] disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={isStreaming || question.trim().length < 2}
        className="px-4 py-2 text-sm font-medium rounded-md bg-[#1A5341] dark:bg-[#2DD4BF] text-white dark:text-stone-950 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
      >
        {isStreaming ? 'Streaming…' : 'Ask'}
      </button>
    </form>
  );
}
