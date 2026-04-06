import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalculatorIcon } from 'lucide-react'
import { useState } from 'react'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import type { ButtonProps } from './Button.tsx'
import { Button, ButtonGroup } from './Button.tsx'

const meta = {
  component: Button,
  argTypes: {
    variant: {
      options: ['solid', 'link', 'outline', 'ghost', 'hint'],
      control: { type: 'select' },
    },
    color: {
      options: [
        'primary',
        'red',
        'orange',
        'amber',
        'yellow',
        'lime',
        'green',
        'emerald',
        'teal',
        'cyan',
        'sky',
        'blue',
        'indigo',
        'violet',
        'purple',
        'fuchsia',
        'pink',
        'gray',
        'slate',
        'zinc',
        'stone',
      ],
      control: { type: 'select' },
    },
    size: { options: ['md', 'sm', 'lg', 'xs'], control: { type: 'select' } },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  args: {
    children: 'Click Me',
    variant: 'solid',
    size: 'md',
    isLoading: false,
  },
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <Button {...args} />
      </StorybookExample>
    )
  },
  parameters: { exclude: ['asChild'] },
}

const variants = {
  Solid: 'solid',
  Outline: 'outline',
  Ghost: 'ghost',
  Hint: 'hint',
  Link: 'link',
} as const
export function Variants(args: ButtonProps) {
  return (
    <StorybookVariants
      render={(variant) => (
        <Button {...args} variant={variant}>
          Click Me
        </Button>
      )}
      variant="variant"
      variants={variants}
    />
  )
}
const sizes = {
  'Extra Small': 'xs',
  Small: 'sm',
  Medium: 'md',
  Large: 'lg',
} as const
export function Sizes() {
  return (
    <StorybookVariants
      render={(size) => {
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginTop: '8px',
              gap: 8,
            }}
          >
            <Button size={size}>Click me</Button>
            <Button icon={<CalculatorIcon />} size={size}>
              Click me
            </Button>
            <Button icon={<CalculatorIcon />} size={size} />
          </div>
        )
      }}
      variant="size"
      variants={sizes}
    />
  )
}

export const Icon: Story = {
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Button icon={<CalculatorIcon size={200} />} />
    </StorybookExample>
  ),
}

function LoadingExample(props: ButtonProps) {
  const [isLoading, setIsLoading] = useState(props.isLoading ?? false)
  return (
    <Button
      {...props}
      isLoading={isLoading}
      onClick={() => setIsLoading((currentValue) => !currentValue)}
    />
  )
}
export const LoadingState: Story = {
  args: { isLoading: true, children: 'Loading...' },
  render: (args) => (
    <StorybookVariants
      render={(variant) => {
        return <LoadingExample {...args} variant={variant} />
      }}
      variant="variant"
      variants={{
        Solid: 'solid',
        Outline: 'outline',
        Ghost: 'ghost',
        Hint: 'hint',
        Link: 'link',
      }}
    />
  ),
}

export const Colors: Story = {
  args: { children: 'Colored Button' },
  render: (args) => (
    <StorybookVariants
      render={(color) => (
        <ButtonGroup>
          <ButtonGroup>
            <Button {...args} color={color} variant="solid" />
          </ButtonGroup>
          <ButtonGroup>
            <Button {...args} color={color} variant="outline" />
          </ButtonGroup>
          <ButtonGroup>
            <Button {...args} color={color} variant="ghost" />
          </ButtonGroup>
          <ButtonGroup>
            <Button {...args} color={color} variant="link" />
          </ButtonGroup>
          <ButtonGroup>
            <Button {...args} color={color} variant="hint" />
          </ButtonGroup>
        </ButtonGroup>
      )}
      variant="color"
      variants={{
        Primary: 'primary',
        Secondary: 'secondary',
        Red: 'red',
        Orange: 'orange',
        Amber: 'amber',
        Yellow: 'yellow',
        Lime: 'lime',
        Green: 'green',
        Emerald: 'emerald',
        Teal: 'teal',
        Cyan: 'cyan',
        Sky: 'sky',
        Blue: 'blue',
        Indigo: 'indigo',
        Violet: 'violet',
        Purple: 'purple',
        Fuchsia: 'fuchsia',
        Pink: 'pink',
        Gray: 'gray',
        Slate: 'slate',
        Zinc: 'zinc',
        Stone: 'stone',
      }}
    />
  ),
}

export const Hero: Story = {
  args: { children: 'Hero Button', hero: true },
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Button {...args} icon={<CalculatorIcon size={200} />} />
    </StorybookExample>
  ),
}

export const TextWithIcon: Story = {
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Button icon={<CalculatorIcon size={200} />}>Calculate</Button>
    </StorybookExample>
  ),
}

export const WithConfirmation: Story = {
  args: {
    children: 'Delete Item',
    color: 'red',
    variant: 'solid',
    confirmation: true,
  },
  render: ({ ...args }, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Button {...args} onClick={() => alert('Item deleted')} />
    </StorybookExample>
  ),
}

export const WithCustomConfirmation: StoryObj<{
  args: {
    title: string
    description: string
    confirmLabel: string
    cancelLabel: string
    destructive: boolean
  }
}> = {
  args: {
    title: 'Archive this item?',
    description:
      'This will move the item to your archive. You can restore it later.',
    confirmLabel: 'Archive',
    cancelLabel: 'Keep',
    destructive: false,
  },
  render: ({ ...args }, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Button confirmation={args} onClick={() => alert('Item archived!')}>
        Archive item
      </Button>
    </StorybookExample>
  ),
}

export const WithStringConfirmation: Story = {
  args: { confirmation: 'Clear all items?' },
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Button {...args} onClick={() => alert('All items cleared!')}>
        Clear All
      </Button>
    </StorybookExample>
  ),
}

export const WithTooltip: Story = {
  args: { tooltip: 'This is a helpful tooltip' },
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <Button {...args}>Hover over me</Button>
      </StorybookExample>
    )
  },
}
