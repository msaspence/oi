import type { Meta, StoryObj } from '@storybook/react-vite'

import { NotFoundScreen } from './NotFoundScreen.tsx'

const meta = { component: NotFoundScreen, parameters: {} } satisfies Meta<
  typeof NotFoundScreen
>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: {} }

export const CustomMessages: Story = {
  args: {
    title: 'Custom Not Found',
    description: 'This is a custom 404 message.',
    navigateToText: 'Back to Dashboard',
    navigateToPath: '/dashboard',
  },
}

export const WithLongDescription: Story = {
  args: {
    description:
      "We couldn't find the page you're looking for. It might have been moved, deleted, or the URL was typed incorrectly. Please check the address and try again, or use the button below to go back to the homepage.",
  },
}

export const WithoutNavigationButton: Story = {
  args: { navigateToPath: false },
}
