import type { Meta, StoryObj } from '@storybook/react-vite'

import { css } from '@msaspence/styled-system/css'

import { Button } from '../controls/Button/Button.tsx'
import { StorybookExample } from '../storybook/StorybookExample.tsx'
import { DebugTheme } from './DebugTheme.tsx'

const meta = {
  component: DebugTheme,
  title: 'Debug/DebugTheme',
} satisfies Meta<typeof DebugTheme>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: null },
  render: (_args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <div>
          <p className={css({ marginBottom: 4 })}>
            Content outside DebugTheme (normal theme)
          </p>
          <DebugTheme>
            <div
              className={css({
                padding: 4,
                borderRadius: 'md',
                backgroundColor: 'background',
                color: 'foreground',
              })}
            >
              <p>Content inside DebugTheme (inverted theme with mono font)</p>
              <Button>Demo Button</Button>
            </div>
          </DebugTheme>
        </div>
      </StorybookExample>
    )
  },
}
