import type { Linter } from 'eslint'
import boundaries from 'eslint-plugin-boundaries'

// Import boundaries shared by every app. Patterns are resolved from the repository root.
export const boundariesConfig: Linter.Config = {
  name: 'monorepo/boundaries',
  files: ['src/**/*.{vue,ts,mts,tsx}'],
  plugins: { boundaries },
  settings: {
    'boundaries/root-path': import.meta.dirname,
    // Resolves workspace package names (`stock/routes`, `shared`) to their real files.
    'import/resolver': { typescript: { alwaysTryTypes: true } },
    'boundaries/elements': [
      { type: 'app', pattern: 'apps/*/src', capture: ['appName'] },
      { type: 'shared', pattern: 'packages/shared/src' },
    ],
  },
  rules: {
    'boundaries/dependencies': [
      'error',
      {
        default: 'disallow',
        message:
          'Import not allowed: {{ from.element.type }} -> {{ to.element.type }}. ' +
          'Allowed: app -> itself or shared, shared -> shared, portal -> stock/refill public entries.',
        policies: [
          {
            from: { element: { type: 'shared' } },
            disallow: [{ to: { element: { type: 'app' } } }],
            message: 'packages/shared must not depend on app "{{ to.element.captured.appName }}".',
          },
          {
            from: { element: { type: 'app' } },
            allow: [
              { to: { element: { type: 'shared' } } },
              { to: { element: { type: 'app', captured: { appName: '{{ from.element.captured.appName }}' } } } },
            ],
          },
          // The portal aggregates stock and refill, through their public entry points only.
          {
            from: { element: { type: 'app', captured: { appName: 'portal' } } },
            allow: [
              {
                to: {
                  element: {
                    type: 'app',
                    captured: { appName: ['stock', 'refill'] },
                    fileInternalPath: ['routes.ts', 'i18n/messages.ts'],
                  },
                },
              },
            ],
          },
          {
            from: { element: { type: 'shared' } },
            allow: [{ to: { element: { type: 'shared' } } }],
          },
        ],
      },
    ],
  },
}
