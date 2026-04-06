import { mergeConfig } from 'vitest/config'

// eslint-disable-next-line @nx/enforce-module-boundaries
import baseConfig from '../../vitest.config.ts'

export default mergeConfig(baseConfig, {
  test: { watch: false, services: ['postgres'] },
})
