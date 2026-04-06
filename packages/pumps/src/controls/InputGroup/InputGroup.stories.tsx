import type { Meta, StoryObj } from '@storybook/react'
import { DollarSignIcon, SearchIcon, SendIcon, XIcon } from 'lucide-react'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { InputGroup } from './InputGroup.tsx'
import { InputGroupAddon } from './InputGroupAddon.tsx'
import { InputGroupButton } from './InputGroupButton.tsx'
import { InputGroupInput } from './InputGroupInput.tsx'
import { InputGroupText } from './InputGroupText.tsx'
import { InputGroupTextarea } from './InputGroupTextarea.tsx'

const meta = {
  component: InputGroup,
  title: 'Controls/InputGroup',
  parameters: {
    docs: {
      description: {
        component:
          'A flexible input grouping component that allows you to combine inputs with addons, buttons, text, and icons. Supports inline and block alignment for versatile form layouts.',
      },
    },
  },
} satisfies Meta<typeof InputGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample exampleWidth="400px" storyContext={storyContext}>
        <InputGroup>
          <InputGroupInput placeholder="Enter text" />
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const WithInlineStartAddon: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="Addon positioned at the inline start (left side) of the input."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <InputGroupText>
              <SearchIcon />
            </InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="Search" />
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const WithInlineEndAddon: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="Addon positioned at the inline end (right side) of the input."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupInput placeholder="Enter amount" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const WithPrefixAndSuffix: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="Input with addons on both sides for complete context."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <InputGroupText>
              <DollarSignIcon />
            </InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="0.00" type="number" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const WithButton: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="Button addon for actions like search or submit."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupInput placeholder="Search for products" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton icon={<SearchIcon />} />
          </InputGroupAddon>
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const WithMultipleButtons: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="Multiple button addons for different actions."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupInput placeholder="Type a message" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton icon={<XIcon />} />
            <InputGroupButton icon={<SendIcon />} />
          </InputGroupAddon>
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const WithKeyboardShortcut: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="Display keyboard shortcuts as addon content."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <InputGroupText>
              <SearchIcon />
            </InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="Search" />
          <InputGroupAddon align="inline-end">
            <kbd>⌘+k</kbd>
          </InputGroupAddon>
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const WithBlockStartAddon: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="Addon positioned at the block start (top) of the input."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupAddon align="block-start">
            <InputGroupText>Subject</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="Enter subject" />
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const WithBlockEndAddon: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="Addon positioned at the block end (bottom) of the input."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupInput placeholder="Enter text" />
          <InputGroupAddon align="block-end">
            <InputGroupText>0/280 characters</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const WithTextarea: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="InputGroup supports textarea with automatic height adjustment."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupAddon align="block-start">
            <InputGroupText>Message</InputGroupText>
          </InputGroupAddon>
          <InputGroupTextarea placeholder="Type your message here" rows={4} />
          <InputGroupAddon align="block-end">
            <InputGroupText>0/500 characters</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const WithTextareaAndButton: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="Textarea with button addon for sending messages."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupTextarea placeholder="Type a message" rows={3} />
          <InputGroupAddon align="block-end">
            <InputGroupButton icon={<SendIcon />} size="sm" variant="outline">
              Send
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const ErrorState: Story = {
  render: (_, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="400px"
        notes="InputGroup shows error styling when the input has aria-invalid attribute."
        storyContext={storyContext}
      >
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <InputGroupText>
              <DollarSignIcon />
            </InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            aria-invalid="true"
            // eslint-disable-next-line @typescript-eslint/no-empty-function
            onChange={() => {}}
            placeholder="0.00"
            type="number"
            value="-50"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </StorybookExample>
    )
  },
}

export const AddonAlignment: Story = {
  render: () => (
    <StorybookVariants
      exampleWidth="400px"
      render={(align) => (
        <InputGroup>
          <InputGroupAddon align={align}>
            <InputGroupText>Label</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="Enter text" />
        </InputGroup>
      )}
      variant="align"
      variants={{
        'Inline Start': 'inline-start',
        'Inline End': 'inline-end',
        'Block Start': 'block-start',
        'Block End': 'block-end',
      }}
    />
  ),
}
