import type { Meta, StoryObj } from '@storybook/react'
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from 'lucide-react'
import type { ComponentProps } from 'react'

import { Dropdown } from '../../navigation/Dropdown/Dropdown.tsx'
import { DropdownMenuContent } from '../../navigation/Dropdown/DropdownMenuContent.tsx'
import { DropdownMenuItem } from '../../navigation/Dropdown/DropdownMenuItem.tsx'
import { DropdownTrigger } from '../../navigation/Dropdown/DropdownTrigger.tsx'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { Button } from './Button.tsx'
import { ButtonGroup } from './ButtonGroup.tsx'

const meta = {
  title: 'Controls/ButtonGroup',
  component: ButtonGroup,
} satisfies Meta<typeof ButtonGroup>

export default meta
type Story = StoryObj<{
  buttonVariant: ComponentProps<typeof Button>['variant']
}>

const defaultStory: Story = {
  args: { buttonVariant: 'solid' },
  argTypes: {
    buttonVariant: {
      options: ['solid', 'outline', 'ghost', 'link', 'hint'],
      control: { type: 'select' },
    },
  },
}

export const Default: Story = {
  ...defaultStory,
  render: (_, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <ButtonGroup>
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
      </StorybookExample>
    )
  },
}
export const Horizontal: Story = {
  render(args, storyContext) {
    return (
      <StorybookExample storyContext={storyContext}>
        <ButtonGroup orientation="horizontal">
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
      </StorybookExample>
    )
  },
}

export const Vertical: Story = {
  args: { buttonVariant: 'solid' },
  render({ buttonVariant }, storyContext) {
    return (
      <StorybookExample storyContext={storyContext}>
        <ButtonGroup orientation="vertical">
          <Button variant={buttonVariant}>One</Button>
          <Button variant={buttonVariant}>Two</Button>
          <Button variant={buttonVariant}>Three</Button>
        </ButtonGroup>
      </StorybookExample>
    )
  },
}

export const Nested: Story = {
  args: { buttonVariant: 'solid' },
  render({ buttonVariant }, storyContext) {
    return (
      <StorybookExample storyContext={storyContext}>
        <ButtonGroup orientation="horizontal">
          <Button variant={buttonVariant}>Parent 1</Button>
          <ButtonGroup>
            <Button variant={buttonVariant}>Child 1</Button>
            <Button variant={buttonVariant}>Child 2</Button>
          </ButtonGroup>
          <Button variant={buttonVariant}>Parent 2</Button>
          <Button variant={buttonVariant}>Parent 3</Button>
        </ButtonGroup>
      </StorybookExample>
    )
  },
}

export const ButtonVariants: Story = {
  render() {
    return (
      <StorybookVariants
        render={(variant) => (
          <ButtonGroup orientation="horizontal">
            <Button variant={variant}>One</Button>
            <Button variant={variant}>Two</Button>
            <Button variant={variant}>Three</Button>
          </ButtonGroup>
        )}
        variant="variant"
        variants={{
          Solid: 'solid',
          Hint: 'hint',
          Outline: 'outline',
          Ghost: 'ghost',
          Link: 'link',
        }}
      />
    )
  },
}

export const WithDropdown: Story = {
  ...defaultStory,
  render({ buttonVariant }, storyContext) {
    return (
      <StorybookExample storyContext={storyContext}>
        <ButtonGroup>
          <Dropdown>
            <Button variant={buttonVariant}>One</Button>
            <DropdownTrigger asChild>
              <Button icon={<ChevronDownIcon />} variant={buttonVariant} />
            </DropdownTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Action 1</DropdownMenuItem>
              <DropdownMenuItem>Action 2</DropdownMenuItem>
              <DropdownMenuItem>Action 1</DropdownMenuItem>
            </DropdownMenuContent>
          </Dropdown>
        </ButtonGroup>
      </StorybookExample>
    )
  },
}

export const Icons: Story = {
  ...defaultStory,
  render({ buttonVariant }, storyContext) {
    return (
      <StorybookExample storyContext={storyContext}>
        <ButtonGroup>
          <Button
            icon={<ChevronLeftIcon />}
            size="sm"
            variant={buttonVariant}
          />
          <Button
            icon={<ChevronRightIcon />}
            size="sm"
            variant={buttonVariant}
          />
        </ButtonGroup>
      </StorybookExample>
    )
  },
}
