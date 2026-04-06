import type { StoryContext } from '@storybook/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { MoreHorizontalIcon } from 'lucide-react'

import { Button } from '../../controls/Button/Button.tsx'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './index.ts'

const meta = { component: Card } satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args, storyContext) => {
    return (
      <StorybookExample exampleWidth="400px" storyContext={storyContext}>
        <Card {...args}>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>
              This is a description of what this card contains.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>This is the main content of the card.</p>
          </CardContent>
          <CardFooter>
            <Button variant="solid">Action</Button>
            <Button variant="outline">Cancel</Button>
          </CardFooter>
        </Card>
      </StorybookExample>
    )
  },
}

export function WithAction(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample exampleWidth="420px" storyContext={storyContext}>
      <Card>
        <CardHeader>
          <CardTitle>Card with Action</CardTitle>
          <CardDescription>
            This card has an action button in the header.
          </CardDescription>
          <CardAction>
            <Button icon={<MoreHorizontalIcon />} size="sm" variant="outline" />
          </CardAction>
        </CardHeader>
        <CardContent>
          <p>Main content goes here.</p>
        </CardContent>
      </Card>
    </StorybookExample>
  )
}

export function SimpleCard(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <Card>
        <CardContent>
          <p>A simple card with just content.</p>
        </CardContent>
      </Card>
    </StorybookExample>
  )
}

export function HeaderOnly(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <Card>
        <CardHeader>
          <CardTitle>Header Only Card</CardTitle>
          <CardDescription>Sometimes you just need a header.</CardDescription>
        </CardHeader>
      </Card>
    </StorybookExample>
  )
}
