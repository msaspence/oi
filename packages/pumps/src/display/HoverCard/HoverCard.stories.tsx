import type { StoryContext } from '@storybook/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarIcon } from 'lucide-react'

import { Button } from '../../controls/Button/Button.tsx'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { HoverCard, HoverCardContent, HoverCardTrigger } from './index.ts'

const meta = { component: HoverCard } satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <HoverCard {...args}>
          <HoverCardTrigger asChild>
            <Button variant="link">@username</Button>
          </HoverCardTrigger>
          <HoverCardContent>
            <div>
              <h4 style={{ marginTop: 0, marginBottom: '0.5rem' }}>
                @username
              </h4>
              <p style={{ margin: 0, color: '#666', fontSize: '0.875rem' }}>
                This is a hover card that displays additional information about
                the user when you hover over their name.
              </p>
            </div>
          </HoverCardContent>
        </HoverCard>
      </StorybookExample>
    )
  },
}

export function WithCustomContent(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <HoverCard>
        <HoverCardTrigger asChild>
          <Button icon={<CalendarIcon />} variant="outline">
            Event Details
          </Button>
        </HoverCardTrigger>
        <HoverCardContent>
          <div>
            <h4 style={{ marginTop: 0, marginBottom: '0.5rem' }}>
              Team Meeting
            </h4>
            <p style={{ margin: '0.5rem 0', fontSize: '0.875rem' }}>
              <strong>Date:</strong> November 13, 2025
            </p>
            <p style={{ margin: '0.5rem 0', fontSize: '0.875rem' }}>
              <strong>Time:</strong> 2:00 PM - 3:00 PM
            </p>
            <p style={{ margin: '0.5rem 0', fontSize: '0.875rem' }}>
              <strong>Location:</strong> Conference Room A
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </StorybookExample>
  )
}

export function SimpleText(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <HoverCard>
        <HoverCardTrigger asChild>
          <span style={{ cursor: 'pointer', textDecoration: 'underline' }}>
            Hover for more info
          </span>
        </HoverCardTrigger>
        <HoverCardContent>
          <p style={{ margin: 0 }}>
            This is additional information displayed in a hover card.
          </p>
        </HoverCardContent>
      </HoverCard>
    </StorybookExample>
  )
}

export function RichContent(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <HoverCard>
        <HoverCardTrigger asChild>
          <Button variant="ghost">Product Info</Button>
        </HoverCardTrigger>
        <HoverCardContent>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div
              style={{
                width: '60px',
                height: '60px',
                flexShrink: 0,
                borderRadius: '4px',
                backgroundColor: '#e5e7eb',
              }}
            />
            <div>
              <h4 style={{ marginTop: 0, marginBottom: '0.25rem' }}>
                Product Name
              </h4>
              <p
                style={{
                  margin: '0.25rem 0',
                  color: '#666',
                  fontSize: '0.875rem',
                }}
              >
                A brief description of the product goes here.
              </p>
              <p
                style={{
                  margin: '0.5rem 0 0',
                  fontSize: '0.875rem',
                  fontWeight: 'bold',
                }}
              >
                $29.99
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </StorybookExample>
  )
}
