/**
 * @file route.ts
 * @description Action plan generation API endpoint.
 * Validates demographic profile, enforces rate limits, and coordinates AI personalization.
 */

import { type NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

import { profileSchema } from '@/domain/profile/validation';
import { createPm25UgM3 } from '@/domain/types';
import { generateFastPlan, orchestratePlan } from '@/server/ai/generatePlan';
import { getClientIp, planRateLimiter } from '@/server/security/rateLimiter';
import { parseBoundedJsonBody } from '@/server/security/requestBody';

export const maxDuration = 10;

const planRequestBodySchema = z.object({
  profile: profileSchema,
  aqiSummary: z.object({
    currentPm25: z.number().min(0).max(1500),
    category: z.string().optional(),
  }),
  locale: z.enum(['en', 'hi', 'bn']).optional(),
  mode: z.enum(['full', 'fast', 'enrich']).default('full').optional(),
});

function checkRateLimit(headers: Headers): { allowed: boolean; retryAfter: number } {
  const clientIp = getClientIp(headers);
  const check = planRateLimiter.check(clientIp);
  return {
    allowed: check.allowed,
    retryAfter: Math.ceil(check.resetMs / 1000),
  };
}

/**
 * POST /api/plan
 * Generates an actionable, profile-tailored lifestyle protection plan.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const rateLimit = checkRateLimit(request.headers);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded for plan generation. Try again later.' },
      { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } },
    );
  }

  const bodyResult = await parseBoundedJsonBody(request);
  if (!bodyResult.success) {
    return bodyResult.response;
  }

  const parsed = planRequestBodySchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid plan request schema.' }, { status: 400 });
  }

  const { profile, aqiSummary, mode = 'full', locale } = parsed.data;
  const pm25 = createPm25UgM3(aqiSummary.currentPm25);
  const result =
    mode === 'fast'
      ? generateFastPlan(profile, pm25)
      : await orchestratePlan(profile, pm25, undefined, locale);

  return NextResponse.json({
    plan: result.plan,
    meta: result.meta,
  });
}
