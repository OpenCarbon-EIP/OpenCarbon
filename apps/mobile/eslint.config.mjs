// Étend la config racine. Les règles strictes (imports, type-imports, prettier)
// sont définies une seule fois à la racine.
import baseConfig from '../../eslint.config.mjs';

export default [
  ...baseConfig,
  {
    // Fichiers de config CommonJS (Node) et artefacts générés : hors lint TS/ESM.
    ignores: [
      '.expo/**',
      'expo-env.d.ts',
      'metro.config.js',
      'babel.config.js',
      'jest.config.js',
      'test/svg-mock.js',
      'eslint.config.mjs',
    ],
  },
  {
    // Le SDK Sentry ne s'importe que dans @opencarbon/monitoring : l'app passe par sa façade (ADR-011).
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@sentry/*'],
              message:
                'Passer par @opencarbon/monitoring (reportError, addBreadcrumb…), jamais par Sentry directement.',
            },
          ],
        },
      ],
    },
  },
];
