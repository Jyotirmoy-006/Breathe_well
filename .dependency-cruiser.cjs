/**
 * @file .dependency-cruiser.cjs
 * @description Dependency cruiser configuration enforcing clean layered architecture boundaries.
 * Rules:
 * 1. domain imports nothing from other layers
 * 2. features import only domain and components
 * 3. server imports only domain
 * 4. app may import all layers
 */

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'domain-imports-nothing-from-other-layers',
      comment:
        'Domain layer must be pure and self-contained; it cannot import from server, features, components, or app.',
      severity: 'error',
      from: { path: '^src/domain' },
      to: { path: '^src/(server|features|components|app)' },
    },
    {
      name: 'features-import-only-domain-and-components',
      comment: 'Features may only import from pure domain logic and shared UI components.',
      severity: 'error',
      from: { path: '^src/features' },
      to: { path: '^src/(server|app)' },
    },
    {
      name: 'server-imports-only-domain',
      comment:
        'Server layer may only import from pure domain logic, never from UI layers (features, components, app).',
      severity: 'error',
      from: { path: '^src/server' },
      to: { path: '^src/(features|components|app)' },
    },
  ],
  options: {
    doNotFollow: {
      path: 'node_modules',
    },
    tsPreCompilationDeps: true,
    tsConfig: {
      fileName: 'tsconfig.json',
    },
  },
};
