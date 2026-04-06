import { resolve } from 'node:path'
import { mergeConfig } from 'vitest/config'

import { config } from '@msaspence/config/node-config'

import baseConfig from './vitest.config.ts'

export default mergeConfig(baseConfig, {
  resolve: {
    // Prioritize browser exports to simulate browser environment
    conditions: ['browser', 'module', 'import', 'default'],
    alias: {
      // Direct file resolution for MSW to bypass export conditions
      'msw/node': resolve(__dirname, 'node_modules/msw/lib/node/index.js'),
    },
  },
  define: {
    // Ensure MSW can detect it's running in Node.js environment
    'process.env.NODE_ENV': JSON.stringify('test'),
    // Define CONFIG global for browser-style config usage
    CONFIG: JSON.stringify({
      ...config.get('public'),
      commitSha: 'test-commit-sha',
    }),
  },
  test: { environment: 'happy-dom' },
})
