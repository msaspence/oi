import nx from '@nx/eslint-plugin'
import panda from '@pandacss/eslint-plugin'
import reactPlugin from 'eslint-plugin-react'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import { createJiti } from 'jiti'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const jiti = createJiti(import.meta.url)
const pandaStyleOrder = await jiti.import(
  './packages/test-tooling/src/eslint/pandaStyleOrder.ts',
)
const pandaPreferLonghand = await jiti.import(
  './packages/test-tooling/src/eslint/preferLonghandProperties.ts',
)

const currentDirectory = path.dirname(fileURLToPath(import.meta.url))

const reactFlatConfigs = reactPlugin.configs

const config = [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  reactFlatConfigs.flat.recommended,
  reactFlatConfigs.flat['jsx-runtime'],
  { settings: { react: { version: 'detect' } } },
  {
    files: ['**/*.json'],
    rules: {
      '@nx/dependency-checks': [
        'error',
        { ignoredFiles: ['{projectRoot}/eslint.config.{js,cjs,mjs,ts}'] },
      ],
    },
  },
  {
    ignores: [
      '**/dist',
      '**/vite.config.*.timestamp*',
      '**/vitest.config.*.timestamp*',
    ],
  },
  {
    files: [
      '**/*.ts',
      '**/*.tsx',
      '**/*.js',
      '**/*.jsx',
      '**/*.cjs',
      '**/*.mjs',
    ],
    plugins: {
      '@pandacss': panda,
      'simple-import-sort': simpleImportSort,
      'panda-style-order': pandaStyleOrder,
      'panda-prefer-longhand': pandaPreferLonghand,
    },
    rules: {
      'no-console': 'error',
      ...panda.configs.recommended.rules,
      '@pandacss/no-debug': 'error',
      '@pandacss/no-dynamic-styling': 'error',
      '@pandacss/no-property-renaming': 'error',
      '@pandacss/no-unsafe-token-fn-usage': 'off',
      '@pandacss/no-hardcoded-color': 'off',
      '@pandacss/no-deprecated-tokens': 'error',
      '@pandacss/no-invalid-token-paths': 'error',
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: false,
          allow: [
            '^.*/eslint(\\.base)?\\.config\\.(?:[cm]?js|ts)$',
            '@msaspence/pumps/toaster',
            'packages/test-tooling/src/eslint/pandaStyleOrder\\.ts',
            'packages/test-tooling/src/eslint/preferLonghandProperties\\.ts',
          ],
          depConstraints: [{ sourceTag: '*', onlyDependOnLibsWithTags: ['*'] }],
        },
      ],
      'react/no-children-prop': ['error', { allowFunctions: true }],
      'react/jsx-sort-props': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', disallowTypeAnnotations: false },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            ['^@?\\w'],
            ['^@msaspence/'],
            [
              '^\\.\\.(?!/?$)',
              '^\\.\\./?$',
              '^\\./(?=.*/)(?!/?$)',
              '^\\.(?!/?$)',
              '^\\./?$',
            ],
          ],
        },
      ],
      'simple-import-sort/exports': 'error',
      'panda-style-order/sorted-styles': 'error',
      'panda-prefer-longhand/prefer-longhand-properties': 'error',
    },
    settings: {
      '@pandacss/configPath': path.resolve(currentDirectory, 'panda.config.ts'),
    },
  },
  { files: ['**/*.stories.{ts,tsx,js,jsx}'], rules: { 'no-console': 'off' } },
  {
    files: ['**/eslint.config.ts'],
    rules: { '@nx/enforce-module-boundaries': 'off' },
  },
]

export default config
