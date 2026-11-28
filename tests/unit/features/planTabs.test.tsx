/**
 * @file planTabs.test.tsx
 * @description Unit tests for PlanSection tab switching, routine time-blocks, and language toggles.
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { generatePlan } from '../../../src/domain/planner/engine';
import { PROFILE_PRESETS } from '../../../src/domain/profile/presets';
import { createPm25UgM3 } from '../../../src/domain/types';
import { PlanSection } from '../../../src/features/plan/PlanSection';

describe('PlanSection', () => {
  const testProfile = PROFILE_PRESETS[0]?.profile ?? {
    householdSize: 4,
    children: true,
    elderly: false,
    sensitiveGroup: true,
    homeType: 'apartment',
    commuteMode: 'car_ac',
    cookingFuel: 'lpg_induction',
    heatingMethod: 'electric_heater',
    hasAirPurifier: false,
    budget: 'flexible',
  };
  const testPlan = generatePlan(testProfile, createPm25UgM3(320));

  it('renders section 04 and default Routine tab with time blocks', () => {
    render(
      <PlanSection
        plan={testPlan}
        activeLocale="en"
        onLocaleChange={vi.fn()}
        selectedActionIds={new Set(['routine-n95-commute'])}
        onToggleAction={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('heading', { name: /your personalized air protection plan/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /routine/i })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/morning/i)).toBeInTheDocument();
    expect(screen.getByText(/06:00 AM – 09:00 AM/i)).toBeInTheDocument();
  });

  it('renders explicit night block in Routine tab with nocturnal inversion guidance', () => {
    render(
      <PlanSection
        plan={testPlan}
        activeLocale="en"
        onLocaleChange={vi.fn()}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
      />,
    );

    // Assert explicit night block heading
    expect(screen.getByText(/Night \(08:00 PM – 06:00 AM\)/i)).toBeInTheDocument();

    // Assert nocturnal inversion guidance copy
    expect(screen.getByText(/Nocturnal Inversion Advisory/i)).toBeInTheDocument();

    // Assert nocturnal inversion action title
    expect(screen.getByText(/Nocturnal inversion bedroom seal/i)).toBeInTheDocument();
  });

  it('switches between Home air, Swaps, and Community tabs', () => {
    render(
      <PlanSection
        plan={testPlan}
        activeLocale="en"
        onLocaleChange={vi.fn()}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
      />,
    );

    const homeTab = screen.getByRole('tab', { name: /home air/i });
    fireEvent.click(homeTab);
    expect(homeTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/ranked domestic interventions/i)).toBeInTheDocument();

    const swapsTab = screen.getByRole('tab', { name: /swaps/i });
    fireEvent.click(swapsTab);
    expect(swapsTab).toHaveAttribute('aria-selected', 'true');

    const communityTab = screen.getByRole('tab', { name: /community/i });
    fireEvent.click(communityTab);
    expect(communityTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/institutional initiatives/i)).toBeInTheDocument();

    fireEvent.keyDown(communityTab, { key: 'Home' });
    const routineTab = screen.getByRole('tab', { name: /routine/i });
    expect(routineTab).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(routineTab, { key: 'End' });
    expect(communityTab).toHaveAttribute('aria-selected', 'true');
  });

  it('displays (assumption) tag in UI for actions with unverified or assumption coefficients', () => {
    render(
      <PlanSection
        plan={testPlan}
        activeLocale="en"
        onLocaleChange={vi.fn()}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
      />,
    );

    const homeTab = screen.getByRole('tab', { name: /home air/i });
    fireEvent.click(homeTab);

    const assumptionTags = screen.getAllByText(/\(assumption\)/i);
    expect(assumptionTags.length).toBeGreaterThan(0);
  });

  it('switches plan language to Hindi (हिन्दी) and updates content & lang attribute', () => {
    const handleLocaleChange = vi.fn();
    const { rerender } = render(
      <PlanSection
        plan={testPlan}
        activeLocale="en"
        onLocaleChange={handleLocaleChange}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
      />,
    );

    const hindiBtn = screen.getByRole('radio', { name: /हिन्दी/i });
    fireEvent.click(hindiBtn);
    expect(handleLocaleChange).toHaveBeenCalledWith('hi');

    rerender(
      <PlanSection
        plan={testPlan}
        activeLocale="hi"
        onLocaleChange={handleLocaleChange}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('heading', { name: /आपकी व्यक्तिगत वायु सुरक्षा योजना/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('tabpanel')).toHaveAttribute('lang', 'hi');
    expect(screen.getAllByText('कम').length).toBeGreaterThan(0);
  });

  it('switches plan language to Bengali (বাংলা) and updates content, lang attribute, and badges', () => {
    const handleLocaleChange = vi.fn();
    const { rerender } = render(
      <PlanSection
        plan={testPlan}
        activeLocale="en"
        onLocaleChange={handleLocaleChange}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
      />,
    );

    const bengaliBtn = screen.getByRole('radio', { name: /বাংলা/i });
    fireEvent.click(bengaliBtn);
    expect(handleLocaleChange).toHaveBeenCalledWith('bn');

    rerender(
      <PlanSection
        plan={testPlan}
        activeLocale="bn"
        onLocaleChange={handleLocaleChange}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('heading', { name: /আপনার ব্যক্তিগত বায়ু সুরক্ষা পরিকল্পনা/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('tabpanel')).toHaveAttribute('lang', 'bn');
    expect(screen.getAllByText('কম').length).toBeGreaterThan(0);
  });

  it('displays severe medical alert banner when air tier is Severe / Very Poor', () => {
    render(
      <PlanSection
        plan={testPlan}
        activeLocale="en"
        onLocaleChange={vi.fn()}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
      />,
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/breathing difficulty or chest discomfort/i)).toBeInTheDocument();
  });

  it('expands action item card to reveal rationale and toggles selection', () => {
    const handleToggle = vi.fn();
    render(
      <PlanSection
        plan={testPlan}
        activeLocale="en"
        onLocaleChange={vi.fn()}
        selectedActionIds={new Set(['routine-n95-commute'])}
        onToggleAction={handleToggle}
      />,
    );

    const toggleBtn = screen.getAllByRole('button', { name: /toggle details for/i })[0]!;
    fireEvent.click(toggleBtn);
    expect(screen.getByText(/why this matters/i)).toBeInTheDocument();

    const checkbox = screen.getAllByRole('checkbox')[0]!;
    fireEvent.click(checkbox);
    expect(handleToggle).toHaveBeenCalled();
  });

  it('renders PlanHeader with AI enrichment button states', async () => {
    const { PlanHeader } = await import('../../../src/features/plan/PlanHeader');
    const { rerender } = render(
      <PlanHeader
        title="Personalized Plan"
        activeLocale="en"
        onLocaleChange={vi.fn()}
        planMode="rule-based"
        isEnriching={false}
        onRegenerateAi={vi.fn()}
      />,
    );
    expect(screen.getByText('Personalize with AI')).toBeInTheDocument();

    rerender(
      <PlanHeader
        title="Personalized Plan"
        activeLocale="en"
        onLocaleChange={vi.fn()}
        planMode="ai"
        isEnriching={false}
        onRegenerateAi={vi.fn()}
      />,
    );
    expect(screen.getByText('Regenerate with AI')).toBeInTheDocument();

    rerender(
      <PlanHeader
        title="Personalized Plan"
        activeLocale="en"
        onLocaleChange={vi.fn()}
        planMode="ai"
        isEnriching={true}
        onRegenerateAi={vi.fn()}
      />,
    );
    expect(screen.getByText('Personalizing...')).toBeInTheDocument();
  });

  it('renders RoutineTab safely when a time block has zero actions', async () => {
    const { RoutineTab } = await import('../../../src/features/plan/RoutineTab');
    render(
      <RoutineTab
        timeBlocks={[
          { timeBlock: 'morning', actions: [] },
          { timeBlock: 'night', actions: [] },
        ]}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
        locale="en"
      />,
    );
    expect(screen.queryByText(/morning/i)).not.toBeInTheDocument();
  });

  it('renders PlanSection when AQI is Good (non-severe)', () => {
    const goodPlan = generatePlan(testProfile, createPm25UgM3(20));
    render(
      <PlanSection
        plan={goodPlan}
        activeLocale="en"
        onLocaleChange={vi.fn()}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
      />,
    );
    expect(
      screen.getByRole('heading', { name: /your personalized air protection plan/i }),
    ).toBeInTheDocument();
  });

  it('renders AI personalized narrative, unquantified suggestions, and error alerts inline', () => {
    const aiPlan = {
      ...testPlan,
      aiNarrative: 'Keep bedrooms sealed from 7 PM and pre-run HEPA purifier before sleep.',
      aiSuggestions: [
        {
          title: 'Wet cloth door sill seal',
          explanation: 'Reduces corridor smoke infiltration during winter peaks.',
          flaggedAsUnquantified: true as const,
        },
      ],
    };

    render(
      <PlanSection
        plan={aiPlan}
        activeLocale="en"
        onLocaleChange={vi.fn()}
        selectedActionIds={new Set()}
        onToggleAction={vi.fn()}
        enrichError="Rate limit reached (10/min). Please wait a minute and try again."
      />,
    );

    expect(screen.getByRole('status')).toHaveTextContent(
      /Keep bedrooms sealed from 7 PM and pre-run HEPA purifier/i,
    );
    expect(screen.getByText(/Wet cloth door sill seal/i)).toBeInTheDocument();
    expect(screen.getByText(/unquantified AI suggestion/i)).toBeInTheDocument();
    expect(screen.getByText(/Rate limit reached \(10\/min\)/i)).toBeInTheDocument();
  });
});
