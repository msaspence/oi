import { mergeConfig } from 'vitest/config'

// eslint-disable-next-line @nx/enforce-module-boundaries
import baseConfig from '../../vitest.browser.config.ts'

export default mergeConfig(baseConfig, {
  test: { css: { include: [/.css$/], postcssConfig: './postcss.config.cjs' } },
})
