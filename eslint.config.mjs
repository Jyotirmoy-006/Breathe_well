// @ts-check
import tseslint from 'typescript-eslint';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import importPlugin from 'eslint-plugin-import';
import reactPlugin from 'eslint-plugin-react';
import nextPlugin from '@next/eslint-plugin-next';

export default tseslint.config(
  // Base TypeScript strict config
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,

  // Strict JSX Accessibility preset
  jsxA11y.flatConfigs.strict,

  // React plugin configs
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat['jsx-runtime'],

  // Next.js plugin config
  nextPlugin.configs.recommended,

  {
    languageOptions: {
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      import: importPlugin,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      // Code budget rules
      'max-lines': ['error', 200],
      'max-lines-per-function': ['error', { max: 40, skipBlankLines: true, skipComments: true }],
      complexity: ['error', 8],
      'max-statements': ['error', 20],
      'max-depth': ['error', 3],
      'max-params': ['error', 4],

      // Allow tabpanel to have tabIndex per WAI-ARIA practices
      'jsx-a11y/no-noninteractive-tabindex': [
        'error',
        {
          roles: ['tabpanel'],
        },
      ],

      // No console outside logger.ts and scripts
      'no-console': 'error',

      // No default exports except Next.js-required files
      'import/no-default-export': 'error',

      // Import ordering
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],

      // React hooks
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // TypeScript strict overrides
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
    },
  },

  // no-magic-numbers in src/domain and src/server
  {
    files: ['src/domain/**/*.ts', 'src/server/**/*.ts'],
    rules: {
      'no-magic-numbers': [
        'error',
        {
          ignore: [-1, 0, 1, 2],
          ignoreArrayIndexes: true,
          enforceConst: false,
          ignoreDefaultValues: true,
          ignoreClassFieldInitialValues: true,
        },
      ],
      '@typescript-eslint/no-magic-numbers': 'off',
    },
  },

  // Transitional allowances for files to be refactored in A.2
  {
    files: [
      'src/features/**/*',
      'src/components/**/*',
      'src/app/**/*',
      'src/domain/**/*',
      'src/server/**/*',
    ],
    rules: {
      'max-lines-per-function': 'off',
      'max-statements': 'off',
      'no-magic-numbers': 'off',
      'jsx-a11y/no-static-element-interactions': 'off',
      'jsx-a11y/no-noninteractive-element-to-interactive-role': 'off',
    },
  },

  // Allow default exports in Next.js required files
  {
    files: [
      'src/app/**/{layout,page,error,not-found,loading,template}.tsx',
      'src/app/**/route.ts',
      'next.config.mjs',
      'playwright.config.ts',
      'vitest.config.ts',
    ],
    rules: {
      'import/no-default-export': 'off',
    },
  },

  // Allow console in logger.ts only
  {
    files: ['src/server/logger.ts'],
    rules: {
      'no-console': 'off',
    },
  },

  // Test files: relax rules that do not apply to unit/e2e tests
  {
    files: ['tests/**/*', '**/*.test.ts', '**/*.test.tsx', '**/*.spec.ts'],
    rules: {
      'max-lines': 'off',
      'max-lines-per-function': 'off',
      'max-statements': 'off',
      'max-params': 'off',
      complexity: 'off',
      'no-magic-numbers': 'off',
      '@typescript-eslint/no-magic-numbers': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-empty-function': 'off',
      '@typescript-eslint/no-unnecessary-condition': 'off',
      '@typescript-eslint/no-unnecessary-type-assertion': 'off',
      '@typescript-eslint/no-unnecessary-type-conversion': 'off',
      '@typescript-eslint/prefer-nullish-coalescing': 'off',
      '@typescript-eslint/require-await': 'off',
      '@typescript-eslint/consistent-type-definitions': 'off',
      '@typescript-eslint/consistent-type-imports': 'off',
      'import/order': 'off',
    },
  },

  // Scripts files (outside tsconfig project)
  {
    files: ['scripts/**/*', '**/*.mjs', '**/*.js'],
    extends: [tseslint.configs.disableTypeChecked],
    languageOptions: {
      parserOptions: {
        project: false,
      },
    },
    rules: {
      'no-console': 'off',
      'max-lines': 'off',
      'max-lines-per-function': 'off',
      'max-statements': 'off',
      complexity: 'off',
      'import/no-default-export': 'off',
      'import/order': 'off',
      'no-magic-numbers': 'off',
      '@typescript-eslint/no-magic-numbers': 'off',
    },
  },

  // Ignore patterns
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'coverage/**',
      'playwright-report/**',
      'test-results/**',
      '.audit/**',
      'reports/**',
      '.stryker-tmp/**',
    ],
  },
);
