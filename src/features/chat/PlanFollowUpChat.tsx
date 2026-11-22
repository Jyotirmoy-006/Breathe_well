/**
 * @file PlanFollowUpChat.tsx
 * @description Accessible grounded follow-up Q&A component under Section 04 Your Plan.
 */

'use client';

import type React from 'react';

import type { ActionPlan } from '@/domain/planner/types';

import { ChatHeader } from './ChatHeader';
import { ChatInputForm } from './ChatInputForm';
import { ChatResponseDisplay } from './ChatResponseDisplay';
import { SuggestedQuestions } from './SuggestedQuestions';
import { useChatStream } from './useChatStream';

export interface PlanFollowUpChatProps {
  readonly plan: ActionPlan;
  readonly aqiSummary?:
    | {
        readonly currentPm25?: number | undefined;
        readonly category?: string | undefined;
      }
    | undefined;
  readonly locale?: 'en' | 'hi' | 'bn' | undefined;
  readonly className?: string | undefined;
}

export function PlanFollowUpChat(props: PlanFollowUpChatProps): React.JSX.Element {
  const { plan, aqiSummary, locale, className = '' } = props;
  const { question, setQuestion, response, isStreaming, error, handleSubmit } = useChatStream({
    plan,
    aqiSummary,
    locale,
  });

  return (
    <div
      role="region"
      aria-label="Action Plan Assistant Q&A"
      className={`border border-stone-300 dark:border-stone-800 rounded-lg p-5 bg-stone-50/70 dark:bg-stone-900/60 shadow-sm space-y-4 ${className}`}
    >
      <ChatHeader />
      <SuggestedQuestions
        disabled={isStreaming}
        onSelect={(q) => {
          setQuestion(q);
          void handleSubmit(q);
        }}
      />
      <ChatInputForm
        question={question}
        onChangeQuestion={setQuestion}
        onSubmit={() => {
          void handleSubmit(question);
        }}
        isStreaming={isStreaming}
      />
      <ChatResponseDisplay response={response} isStreaming={isStreaming} error={error} />
      <p className="text-[11px] text-stone-600 dark:text-stone-400 italic">
        Deterministic guardrail active: SaafSaans cannot prescribe drugs or provide clinical
        diagnoses.
      </p>
    </div>
  );
}
