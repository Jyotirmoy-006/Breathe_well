import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const THEMES = ['paper', 'night'] as const;
const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 375, height: 667 },
] as const;
const AQI_TIERS = [
  { name: 'Good', pm25: 15, aqi: 35, category: 'Good' },
  { name: 'Moderate', pm25: 75, aqi: 150, category: 'Moderate' },
  { name: 'Very Poor', pm25: 180, aqi: 340, category: 'Very Poor' },
  { name: 'Severe', pm25: 320, aqi: 425, category: 'Severe' },
] as const;

test.describe('Axe-Core 16-State Accessibility Matrix', () => {
  for (const tier of AQI_TIERS) {
    for (const theme of THEMES) {
      for (const vp of VIEWPORTS) {
        test(`passes axe audit: ${tier.name} tier x ${theme} theme x ${vp.name}`, async ({
          page,
        }) => {
          await page.setViewportSize({ width: vp.width, height: vp.height });

          await page.route('**/api/air-quality*', async (route) => {
            await route.fulfill({
              status: 200,
              contentType: 'application/json',
              body: JSON.stringify({
                live: {
                  currentPm25: tier.pm25,
                  currentPm10: tier.pm25 * 1.5,
                  currentNo2: 40,
                  aqi: tier.aqi,
                  cpcbCategory: tier.category,
                  whoMultiple: Math.max(1, Math.round(tier.pm25 / 15)),
                  recordedAtIso: '2026-11-22T10:00:00.000Z',
                },
                hourly: [
                  {
                    hour: 0,
                    pm25: tier.pm25,
                    aqi: tier.aqi,
                    cpcbCategory: tier.category,
                    cpcbSubIndex: tier.aqi,
                  },
                  {
                    hour: 6,
                    pm25: tier.pm25,
                    aqi: tier.aqi,
                    cpcbCategory: tier.category,
                    cpcbSubIndex: tier.aqi,
                  },
                  {
                    hour: 12,
                    pm25: tier.pm25,
                    aqi: tier.aqi,
                    cpcbCategory: tier.category,
                    cpcbSubIndex: tier.aqi,
                  },
                  {
                    hour: 18,
                    pm25: tier.pm25,
                    aqi: tier.aqi,
                    cpcbCategory: tier.category,
                    cpcbSubIndex: tier.aqi,
                  },
                ],
                weatherExplainer: {
                  headline: 'Atmospheric boundary layer stagnation',
                  stagnationIndex: 65,
                  boundaryLayerMeters: 450,
                  relativeHumidityPct: 70,
                  windSpeedKmh: 8,
                  windDirectionCompass: 'NW',
                },
              }),
            });
          });

          await page.goto('/');

          // Apply theme
          await page.evaluate((t) => {
            document.documentElement.setAttribute('data-theme', t);
            if (t === 'night') {
              document.documentElement.classList.add('dark');
            } else {
              document.documentElement.classList.remove('dark');
            }
          }, theme);

          await page.waitForTimeout(200);

          const axeResults = await new AxeBuilder({ page })
            .withRules(['color-contrast', 'html-has-lang', 'landmark-one-main', 'region'])
            .analyze();

          expect(axeResults.violations).toEqual([]);
        });
      }
    }
  }

  for (const theme of THEMES) {
    test(`passes axe audit on dialogs and drawers in ${theme} theme`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto('/');

      await page.evaluate((t) => {
        document.documentElement.setAttribute('data-theme', t);
        if (t === 'night') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }, theme);

      // Audit Shortcuts Modal
      const shortcutsBtn = page.getByRole('button', { name: /shortcuts/i });
      await shortcutsBtn.click();
      const shortcutsModal = page.getByRole('dialog', { name: /keyboard shortcuts/i });
      await expect(shortcutsModal).toBeVisible();

      const modalAxe = await new AxeBuilder({ page })
        .withRules(['color-contrast', 'region'])
        .analyze();
      expect(modalAxe.violations).toEqual([]);

      await page.keyboard.press('Escape');
      await expect(shortcutsModal).not.toBeVisible();

      // Audit Impact Explainer Drawer
      const explainBtn = page.getByRole('button', { name: /how we estimate this/i });
      await explainBtn.click();
      const explainDrawer = page.getByRole('dialog', { name: /how we estimate your impact/i });
      await expect(explainDrawer).toBeVisible();

      const drawerAxe = await new AxeBuilder({ page })
        .withRules(['color-contrast', 'region'])
        .analyze();
      expect(drawerAxe.violations).toEqual([]);
    });
  }
});
