import type { Args, StoryContext } from '@storybook/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactNode } from 'react'
import { useState } from 'react'

import {
  DebugModeProvider,
  ThemeProvider,
  useDebugMode,
} from '@msaspence/client-context'
import { css } from '@msaspence/styled-system/css'

import { Button } from '../../controls/Button/index.ts'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { Debug } from './Debug.tsx'

function DebugModeStatusDisplay() {
  const { isDebugMode } = useDebugMode()
  return (
    <div
      style={{
        padding: '8px 12px',
        border: '1px solid #d1d5db',
        borderRadius: '4px',
        marginBottom: '16px',
        backgroundColor: isDebugMode ? '#dcfce7' : '#fee2e2',
        color: isDebugMode ? '#166534' : '#991b1b',
      }}
    >
      <strong>Debug Mode:</strong>{' '}
      <span style={{ fontFamily: 'monospace' }}>
        {isDebugMode ? 'true' : 'false'}
      </span>
    </div>
  )
}

const meta = {
  component: Debug,
  title: 'Debug/Debug',
  parameters: {
    withoutContextProvider: true,
    docs: {
      description: {
        component:
          'The Debug component conditionally renders its children based on the debug configuration. It must be used within a DebugModeProvider.',
      },
    },
  },
} satisfies Meta<typeof Debug>

export default meta
type Story = StoryObj<typeof meta>

export const DefaultValue: Story = {
  args: {
    children: (
      <>
        <DebugModeStatusDisplay />
        <p>
          The default debug mode depends on environmental <code>debugMode</code>
          configuration.
        </p>
        <Debug>
          <p>This content is only visible when debug mode is enabled.</p>
        </Debug>
      </>
    ),
  },
  render: ({ children }, storyContext) => (
    <ThemeProvider padded theme={storyContext.globals.theme}>
      <StorybookExample storyContext={storyContext}>
        <DebugModeProvider>{children}</DebugModeProvider>
      </StorybookExample>
    </ThemeProvider>
  ),
}

function DebugContent() {
  return (
    <div
      style={{
        padding: '16px',
        border: '1px solid #fbbf24',
        borderRadius: '4px',
        marginTop: '16px',
        backgroundColor: '#fef3c7',
      }}
    >
      <strong>
        <span aria-label="bug" role="img">
          🐛
        </span>{' '}
        Debug Mode Active
      </strong>
      <p>This content is only visible when debug mode is enabled.</p>
      <p>
        Debug mode is controlled by the <code>debug</code> configuration value.
      </p>
    </div>
  )
}

function WithDebugPropOverrideStory({
  args,
  storyContext,
}: {
  args: { children: ReactNode }
  storyContext: StoryContext
}) {
  const [debugMode, setDebugMode] = useState(false)

  return (
    <ThemeProvider padded theme={storyContext.globals.theme}>
      <StorybookExample storyContext={storyContext}>
        <div>
          <Button
            className={css({ marginBottom: 2 })}
            onClick={() => setDebugMode(!debugMode)}
            size="sm"
          >
            Toggle Debug Mode
          </Button>

          <DebugModeProvider value={debugMode}>
            <DebugModeStatusDisplay />
            <p>This content is always visible</p>
            <Debug {...args} />
          </DebugModeProvider>
        </div>
      </StorybookExample>
    </ThemeProvider>
  )
}

export const WithDebugPropOverride: Story = {
  args: { children: <DebugContent /> },
  render: (args, storyContext) => (
    <WithDebugPropOverrideStory args={args} storyContext={storyContext} />
  ),
}

export function DebugModeSettingInternal(
  args: Args,
  storyContext: StoryContext,
) {
  return (
    <ThemeProvider padded theme={storyContext.globals.theme}>
      <DebugModeProvider>
        <DebugModeStatusDisplay />
        <InternalToggle />
        <p>Always visible content</p>
        <Debug>
          <p>Debug content</p>
        </Debug>
      </DebugModeProvider>
    </ThemeProvider>
  )
}

function InternalToggle() {
  const { toggleDebugMode } = useDebugMode()
  return (
    <Button onClick={toggleDebugMode} size="sm" style={{ marginBottom: 16 }}>
      Toggle Debug Mode
    </Button>
  )
}

export function DebugModeGlobalSwitch(args: Args, storyContext: StoryContext) {
  return (
    <ThemeProvider padded theme={storyContext.globals.theme}>
      <DebugModeProvider>
        <DebugModeStatusDisplay />
        <InternalToggle />
        <p>Debug mode can be controlled from the console using:</p>
        <ul>
          <li>
            <code>window.debugMode.enable()</code>
          </li>
          <li>
            <code>window.debugMode.disable()</code>
          </li>
          <li>
            <code>window.debugMode.toggle()</code>
          </li>
          <li>
            <code>window.debugMode.reset()</code>
          </li>
        </ul>
        <Debug>
          <p>Debug content</p>
        </Debug>
      </DebugModeProvider>
    </ThemeProvider>
  )
}
