/// <reference types='vitest' />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { execSync } from 'node:child_process'
import { defineConfig } from 'vite'
import { analyzer } from 'vite-bundle-analyzer'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import mkcert from 'vite-plugin-mkcert'

import { config } from '@msaspence/config/node-config'

// Vite doesn't like importing typescript files from other packages so we go direct
// eslint-disable-next-line @nx/enforce-module-boundaries
import { preloadFontsPlugin } from '../../packages/pumps/src/plugins/index.ts'

export default defineConfig({
  root: __dirname,
  publicDir: 'public',
  cacheDir: '../../node_modules/.vite/apps/webapp',
  preview: {
    port: config.get('@msaspence/webapp.port') + 1000,
    host: 'lvh.me',
  },
  server: { port: config.get('@msaspence/webapp.port'), host: 'lvh.me' },
  plugins: [
    tailwindcss(),
    preloadFontsPlugin(),
    react(),
    mkcert({ hosts: ['lvh.me', '*.lvh.me'] }),
    ViteImageOptimizer({}),
    analyzer({
      analyzerMode: 'static',
      openAnalyzer: false,
      fileName: './stats.html',
    }),
  ],
  define: {
    CONFIG: JSON.stringify({
      ...config.get('public'),
      commitSha: getCommitSha(),
    }),
  },
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: { transformMixedEsModules: true },
  },
  test: {
    watch: false,
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: './test-output/vitest/coverage',
      provider: 'v8',
    },
  },
})

function getCommitSha(): string {
  try {
    return (
      process.env.GIT_COMMIT_SHA?.trim() ||
      execSync('git rev-parse HEAD').toString().trim()
    )
  } catch {
    // ignore failures, leave blank
    return ''
  }
}
