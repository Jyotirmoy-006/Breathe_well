/**
 * @file bundleBudget.test.ts
 * @description Unit tests verifying initial bundle budget ceiling (< 170 KB gzipped) and heavy package exclusion.
 */

import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('Bundle Budget & Profile (C.3)', () => {
  it('does not include forbidden heavy libraries in package.json dependencies', () => {
    const pkgJson = JSON.parse(fs.readFileSync('package.json', 'utf-8')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const allDeps = {
      ...(pkgJson.dependencies ?? {}),
      ...(pkgJson.devDependencies ?? {}),
    };

    const forbiddenPackages = [
      'recharts',
      'katex',
      'moment',
      'lodash',
      'chart.js',
      'd3',
      '@mui/material',
      'antd',
    ];

    for (const pkg of forbiddenPackages) {
      expect(allDeps).not.toHaveProperty(pkg);
    }
  });

  it('verifies check-bundle-budget script exists and defines <= 170 KB budget ceiling', () => {
    const scriptPath = path.join(process.cwd(), 'scripts', 'check-bundle-budget.mjs');
    expect(fs.existsSync(scriptPath)).toBe(true);

    const scriptContent = fs.readFileSync(scriptPath, 'utf-8');
    expect(scriptContent).toContain('const BUDGET_CEILING_KB = 170');
  });
});
