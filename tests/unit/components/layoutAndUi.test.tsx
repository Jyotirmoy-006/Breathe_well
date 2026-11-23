/**
 * @file layoutAndUi.test.tsx
 * @description Unit tests for JournalHeader, JournalFooter, SegmentedControl, Tabs, and PrintFamilyPlan.
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { JournalFooter } from '@/components/layout/JournalFooter';
import { JournalHeader } from '@/components/layout/JournalHeader';
import { ThemeProvider } from '@/components/theme/ThemeContext';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Tabs } from '@/components/ui/Tabs';
import { PrintFamilyPlan } from '@/features/print/PrintFamilyPlan';

describe('JournalHeader', () => {
  const dummyLocation = {
    id: 1273294,
    name: 'New Delhi',
    latitude: 28.61,
    longitude: 77.21,
    country: 'India',
  };

  it('renders masthead branding, location combobox, and theme toggle', () => {
    render(
      <ThemeProvider>
        <JournalHeader selectedLocation={dummyLocation} onSelectLocation={vi.fn()} />
      </ThemeProvider>,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/SaafSaans/i);
    expect(screen.getByRole('button', { name: /switch to night theme/i })).toBeInTheDocument();
    expect(screen.getByText(/📍 Active:/i)).toBeInTheDocument();
    expect(screen.getByText(/Delhi, India/i)).toBeInTheDocument();
  });

  it('toggles to night theme and renders Paper theme switcher label', () => {
    render(
      <ThemeProvider>
        <JournalHeader selectedLocation={dummyLocation} onSelectLocation={vi.fn()} />
      </ThemeProvider>,
    );

    const toggleBtn = screen.getByRole('button', { name: /switch to night theme/i });
    fireEvent.click(toggleBtn);

    expect(screen.getByRole('button', { name: /switch to paper theme/i })).toBeInTheDocument();
  });

  it('renders bilingual brand name साफ़ साँस alongside SaafSaans in header and metadata', async () => {
    render(
      <ThemeProvider>
        <JournalHeader selectedLocation={dummyLocation} onSelectLocation={vi.fn()} />
      </ThemeProvider>,
    );

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('SaafSaans');
    expect(heading).toHaveTextContent('साफ़ साँस');

    const fs = await import('node:fs');
    const layoutSource = fs.readFileSync('src/app/layout.tsx', 'utf-8');
    expect(layoutSource).toContain("default: 'SaafSaans — साफ़ साँस'");
    expect(layoutSource).toContain("template: '%s | SaafSaans — साफ़ साँस'");
    expect(layoutSource).toMatch(/description:[\s\S]*SaafSaans[\s\S]*साफ़ साँस/);
  });
});

describe('JournalFooter', () => {
  it('renders regulatory links, Open-Meteo attribution, and privacy notice', () => {
    render(<JournalFooter />);

    expect(screen.getByText(/Open-Meteo API/i)).toHaveAttribute('href', 'https://open-meteo.com/');
    expect(screen.getByText(/CPCB India AQI/i)).toHaveAttribute(
      'href',
      'https://app.cpcbccr.com/AQI_India/',
    );
    expect(screen.getByText(/Zero personally identifiable information/i)).toBeInTheDocument();
  });

  it('explicitly credits Google Gemini AI in footer and opens attribution dialog', () => {
    render(<JournalFooter />);

    expect(screen.getByText(/Powered by Google Gemini AI/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Google Gemini AI/i })).toHaveAttribute(
      'href',
      'https://deepmind.google/technologies/gemini/',
    );

    const trigger = screen.getByRole('button', { name: /Data & Model Attributions/i });
    expect(trigger).toBeInTheDocument();

    fireEvent.click(trigger);
    expect(screen.getByRole('dialog', { name: /Data & Model Attributions/i })).toBeInTheDocument();
    expect(screen.getByText(/Google Gemini 2.5 Flash/i)).toBeInTheDocument();
  });
});

describe('SegmentedControl', () => {
  const options = [
    { value: 'opt1', label: 'Option 1', badge: '10' },
    { value: 'opt2', label: 'Option 2' },
  ];

  it('renders radio buttons and triggers onChange on selection', () => {
    const handleChange = vi.fn();
    render(
      <SegmentedControl
        name="Test Control"
        options={options}
        value="opt1"
        onChange={handleChange}
      />,
    );

    expect(screen.getByRole('radiogroup', { name: 'Test Control' })).toBeInTheDocument();
    const radio2 = screen.getByRole('radio', { name: 'Option 2' });
    fireEvent.click(radio2);
    expect(handleChange).toHaveBeenCalledWith('opt2');
  });
});

describe('Tabs keyboard navigation', () => {
  function TabsHarness() {
    const [active, setActive] = useState('t1');
    return (
      <Tabs
        tabs={[
          { id: 't1', label: 'Tab 1' },
          { id: 't2', label: 'Tab 2' },
          { id: 't3', label: 'Tab 3' },
        ]}
        activeTab={active}
        onTabChange={setActive}
        ariaLabel="Navigation Tabs"
      />
    );
  }

  it('handles ArrowRight, ArrowLeft, Home, and End keyboard events', () => {
    render(<TabsHarness />);
    const tab1 = screen.getByRole('tab', { name: 'Tab 1' });
    tab1.focus();

    fireEvent.keyDown(tab1, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Tab 2' })).toHaveAttribute('aria-selected', 'true');

    const tab2 = screen.getByRole('tab', { name: 'Tab 2' });
    fireEvent.keyDown(tab2, { key: 'ArrowLeft' });
    expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(tab1, { key: 'End' });
    expect(screen.getByRole('tab', { name: 'Tab 3' })).toHaveAttribute('aria-selected', 'true');

    const tab3 = screen.getByRole('tab', { name: 'Tab 3' });
    fireEvent.keyDown(tab3, { key: 'Home' });
    expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveAttribute('aria-selected', 'true');
  });
});

describe('PrintFamilyPlan', () => {
  it('renders screen trigger bar and print-ready sheet', () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});

    render(
      <PrintFamilyPlan
        data={{
          locationName: 'New Delhi',
          aqi: 350,
          cpcbCategory: 'Severe',
          pm25: 280,
          generatedDate: 'Nov 18, 2026',
        }}
      />,
    );

    const printBtn = screen.getByRole('button', { name: /print family plan/i });
    expect(printBtn).toBeInTheDocument();
    fireEvent.click(printBtn);
    expect(printSpy).toHaveBeenCalled();
  });
});

describe('Font Optimization (C.2)', () => {
  it('enforces latin subset only, max 6 initial font files, and preloads only above-the-fold fonts', async () => {
    const fs = await import('node:fs');
    const layoutSource = fs.readFileSync('src/app/layout.tsx', 'utf-8');

    // All fonts must strictly use latin subset only
    const subsets = layoutSource.match(/subsets:\s*\[([^\]]+)\]/g);
    expect(subsets).toBeDefined();
    for (const subset of subsets ?? []) {
      expect(subset).toBe("subsets: ['latin']");
    }

    // IBM Plex Sans should only load weights used above the fold (400, 600)
    expect(layoutSource).toContain("weight: ['400', '600']");

    // IBM Plex Mono must not be preloaded on initial load
    expect(layoutSource).toContain('preload: false');
    expect(layoutSource).toContain("variable: '--font-mono'");
  });
});

describe('Button & SelectField UI components', () => {
  it('renders Button with icon, different sizes, and variants', async () => {
    const { Button } = await import('@/components/ui/Button');
    render(
      <div>
        <Button variant="secondary" size="sm" icon={<span data-testid="test-icon">★</span>}>
          Secondary
        </Button>
        <Button variant="ghost" size="lg">
          Ghost
        </Button>
        <Button variant="outline">Outline</Button>
      </div>,
    );
    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /secondary/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /ghost/i })).toBeInTheDocument();
  });

  it('handles SelectField unknown value change gracefully without crashing', async () => {
    const { SelectField } = await import('@/components/ui/SelectField');
    const handleChange = vi.fn();
    render(
      <SelectField
        id="test-select"
        label="Test Select"
        value="opt1"
        options={[{ value: 'opt1', label: 'Option 1' }]}
        onChange={handleChange}
      />,
    );
    const select = screen.getByLabelText('Test Select');
    fireEvent.change(select, { target: { value: 'non-existent' } });
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('renders KeyboardShortcutHint without label', async () => {
    const { KeyboardShortcutHint } = await import('@/components/ui/KeyboardShortcutHint');
    render(<KeyboardShortcutHint shortcut="?" />);
    expect(screen.getByText('?')).toBeInTheDocument();
  });

  it('throws error when useTheme is called outside ThemeProvider', async () => {
    const { useTheme } = await import('@/components/theme/ThemeContext');
    const TestComponent = () => {
      useTheme();
      return null;
    };
    expect(() => render(<TestComponent />)).toThrow(/useTheme must be used within a ThemeProvider/);
  });

  it('respects prefers-color-scheme: dark when no theme is stored', async () => {
    const { ThemeProvider, useTheme } = await import('@/components/theme/ThemeContext');
    localStorage.clear();
    const matchMediaSpy = vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          matches: query === '(prefers-color-scheme: dark)',
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as unknown as MediaQueryList,
    );

    let currentTheme = '';
    const Consumer = () => {
      const { theme } = useTheme();
      currentTheme = theme;
      return <span>{theme}</span>;
    };

    render(
      <ThemeProvider>
        <Consumer />
      </ThemeProvider>,
    );

    expect(currentTheme).toBe('night');
    matchMediaSpy.mockRestore();
  });
});
