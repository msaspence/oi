import { dirname, resolve } from 'path'
import { defineConfig } from 'vitest/config'
const rootDir = dirname(__filename)

export default defineConfig({
  cacheDir: resolve(rootDir, 'node_modules/.vite'),
  plugins: [],
  test: {
    watch: false,
    globals: true,
    environment: 'node',
    reporters: ['default'],
    passWithNoTests: true,
    coverage: {
      reportsDirectory: resolve(rootDir, './test-output/vitest/coverage'),
      provider: 'v8' as const,
    },
    projects: process.env.VSCODE_PID
      ? [resolve(rootDir, 'packages/*'), resolve(rootDir, 'apps/*')]
      : undefined,
    setupFiles: [resolve(rootDir, './test-setup.ts')],
    server: {
      deps: {
        inline: [
          '@aws-sdk/client-s3',
          '@aws-sdk/core',
          '@aws-sdk/s3-request-presigner',
          '@aws-sdk/util-format-url',
          '@smithy/core',
        ],
      },
    },
  },
})
