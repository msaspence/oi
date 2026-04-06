import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin'
import type { StorybookConfig } from '@storybook/react-vite'
import react from '@vitejs/plugin-react'
import { execSync } from 'node:child_process'
import { mergeConfig } from 'vite'

import { config as nodeConfig } from '@msaspence/config/node-config'

import { preloadFontsPlugin } from '../src/plugins/index.ts'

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

const config: StorybookConfig = {
  stories: ['../src/**/*.@(mdx|stories.@(js|jsx|ts|tsx))'],
  addons: [],
  framework: { name: '@storybook/react-vite', options: {} },
  viteFinal: async (config) =>
    mergeConfig(config, {
      plugins: [react(), preloadFontsPlugin(), nxViteTsPaths()],
      define: {
        CONFIG: JSON.stringify({
          ...nodeConfig.get('public'),
          commitSha: getCommitSha(),
        }),
      },
    }),
}

export default config

// To customize your Vite configuration you can use the viteFinal field.
// Check https://storybook.js.org/docs/react/builders/vite#configuration
// and https://nx.dev/recipes/storybook/custom-builder-configs
