import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckCircleIcon, InfoIcon } from 'lucide-react'
import { useState } from 'react'

import { css } from '@msaspence/styled-system/css'

import { Tooltip } from './Tooltip.tsx'

const meta = { component: Tooltip, parameters: {} } satisfies Meta<
  typeof Tooltip
>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: (
      <div className={css({ padding: 4, margin: '0px', background: 'red' })}>
        Hover me
      </div>
    ),

    tooltip: 'This is a tooltip',
    arrow: true,
  },
  argTypes: {
    variant: { options: ['default', 'toast'], control: { type: 'select' } },
    color: { options: [undefined, 'success'], control: { type: 'select' } },
    arrow: { control: { type: 'boolean' } },
    sideOffset: { control: { type: 'number' } },
    side: {
      options: ['top', 'right', 'bottom', 'left'],
      control: { type: 'select' },
    },
  },
}

export function BasicTooltip() {
  return (
    <div style={{ display: 'flex', padding: '100px', gap: '16px' }}>
      <Tooltip tooltip="Simple tooltip text">Hover me</Tooltip>
    </div>
  )
}

export function WithIcon() {
  return (
    <div style={{ display: 'flex', padding: '100px', gap: '16px' }}>
      <Tooltip icon={<InfoIcon size={16} />} tooltip="Information tooltip">
        Info
      </Tooltip>
      <Tooltip icon={<CheckCircleIcon size={16} />} tooltip="Success message">
        Success
      </Tooltip>
    </div>
  )
}

export function ToastVariant() {
  return (
    <>
      <div>
        <Tooltip tooltip="This is a toast notification" variant="toast">
          Show toast tooltip
        </Tooltip>
      </div>
      <div>
        <Tooltip
          color="success"
          icon={<CheckCircleIcon size={16} />}
          tooltip="Success toast"
          variant="toast"
        >
          Success toast
        </Tooltip>
      </div>
    </>
  )
}

export function NoArrow() {
  return (
    <div style={{ display: 'flex', padding: '100px', gap: '16px' }}>
      <Tooltip arrow={false} tooltip="Tooltip without arrow">
        No arrow
      </Tooltip>
    </div>
  )
}

export function DifferentPositions() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '100px',
        gap: '16px',
      }}
    >
      <Tooltip side="top" tooltip="Top tooltip">
        Top
      </Tooltip>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Tooltip side="left" tooltip="Left tooltip">
          Left
        </Tooltip>
        <Tooltip side="right" tooltip="Right tooltip">
          Right
        </Tooltip>
      </div>
      <Tooltip side="bottom" tooltip="Bottom tooltip">
        Bottom
      </Tooltip>
    </div>
  )
}

export function ConditionalTooltip() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        padding: '100px',
        gap: '16px',
      }}
    >
      <div>
        <Tooltip tooltip="This will show">With tooltip</Tooltip>
      </div>
      <div>
        <Tooltip>Without tooltip</Tooltip>
      </div>
      <div>
        <Tooltip tooltip={null}>Null tooltip</Tooltip>
      </div>
      <div>
        <Tooltip tooltip="">Empty string tooltip</Tooltip>
      </div>
    </div>
  )
}

export function Controlled() {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <>
      <Tooltip
        open={isOpen}
        side="right"
        tooltip="Externally controlled tooltip"
      >
        Anchor
      </Tooltip>
      <div style={{ marginTop: '64px' }}>
        <button onClick={() => setIsOpen((currentValue) => !currentValue)}>
          {isOpen ? 'Close' : 'Open'} Tooltip
        </button>
      </div>
    </>
  )
}
