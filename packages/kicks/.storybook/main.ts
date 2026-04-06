import type { StorybookConfig } from '@storybook/react-vite'

import baseConfig from '@msaspence/pumps/storybook/main.ts'

const config: StorybookConfig = {
  ...baseConfig,
  framework: { name: '@storybook/react-vite', options: {} },
}

export default config
