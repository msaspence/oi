import type { Meta, StoryObj } from '@storybook/react-vite'
import { MoonIcon, SunIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { ThemeProvider, useTheme } from '@msaspence/client-context'
import { css } from '@msaspence/styled-system/css'

import { Button } from '../controls/Button/Button.tsx'
import { ButtonGroup } from '../controls/Button/ButtonGroup.tsx'
import { StorybookExample } from '../storybook/StorybookExample.tsx'
import { InvertTheme } from './InvertTheme.tsx'

const meta = {
  component: InvertTheme,
  title: 'Theming/InvertTheme',
} satisfies Meta<typeof InvertTheme>

export default meta
type Story = StoryObj<typeof meta>

function ThemeDisplay({ children }: { children?: ReactNode }) {
  const { theme } = useTheme()
  return (
    <div
      className={css({
        padding: 4,
        borderRadius: 'md',
        backgroundColor: 'background',
        color: 'foreground',
      })}
    >
      <div
        className={css({
          marginBottom: 4,
          '&:last-child': { marginBottom: 0 },
        })}
      >
        Current theme: <strong>{theme}</strong>
      </div>
      {children}
    </div>
  )
}

export const Default: Story = {
  args: { children: null },
  render: (_args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <div
          className={css({ display: 'flex', flexDirection: 'column', gap: 4 })}
        >
          <ThemeDisplay>
            <InvertTheme>
              <ThemeDisplay />
            </InvertTheme>
          </ThemeDisplay>
        </div>
      </StorybookExample>
    )
  },
}

export const NestedInversion: Story = {
  args: { children: null },
  render: (_args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <div
          className={css({ display: 'flex', flexDirection: 'column', gap: 4 })}
        >
          <ThemeDisplay>
            <InvertTheme>
              <ThemeDisplay>
                <InvertTheme>
                  <ThemeDisplay />
                </InvertTheme>
              </ThemeDisplay>
            </InvertTheme>
          </ThemeDisplay>
        </div>
      </StorybookExample>
    )
  },
}

export const WithThemeControl: Story = {
  args: { children: null },
  parameters: { withoutContextProvider: true },
  render: (_args, storyContext) => {
    return (
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          margin: 4,
          gap: 4,
        })}
      >
        <StorybookExample storyContext={storyContext}>
          <ThemeProvider>
            <ThemeDisplay>
              <InvertTheme>
                <ThemeDisplay>
                  <InvertTheme>
                    <ThemeDisplay>
                      <ThemeControl />
                    </ThemeDisplay>
                  </InvertTheme>
                </ThemeDisplay>
              </InvertTheme>
            </ThemeDisplay>
          </ThemeProvider>
        </StorybookExample>
      </div>
    )
  },
}

function ThemeControl() {
  const { setTheme } = useTheme()
  return (
    <ButtonGroup>
      <Button
        icon={<SunIcon />}
        onClick={() => {
          setTheme('light')
        }}
      >
        Light
      </Button>
      <Button icon={<MoonIcon />} onClick={() => setTheme('dark')}>
        Dark
      </Button>
    </ButtonGroup>
  )
}
