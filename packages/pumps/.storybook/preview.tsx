import { ContextProvider } from '@msaspence/client-context'
import { cva } from '@msaspence/styled-system/css'

import '../fonts/fonts.css'
import '../src/index.css'
import './storybook.css'

const style = cva({
  base: {
    minHeight: '100vh',
    backgroundColor: 'var(--colors-background)',
    color: 'var(--colors-text)',
  },
  variants: {
    layout: { default: { padding: '20px' }, fullscreen: { padding: 0 } },
  },
})
export default {
  decorators: [
    (Story, { globals, parameters }) => {
      const content = (
        <div
          className={style({
            layout:
              (parameters.layout ?? parameters.withoutContextProvider)
                ? 'fullscreen'
                : 'default',
          })}
          id="storybook-container"
        >
          <Story />
        </div>
      )
      if (parameters.withoutContextProvider) return content
      return (
        <ContextProvider brand={globals.brand} theme={globals.theme}>
          {content}
        </ContextProvider>
      )
    },
  ],
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'sun',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
      },
      control: { type: 'radio', options: ['light', 'dark'] },
    },
  },

  initialGlobals: { theme: 'light' },
}
