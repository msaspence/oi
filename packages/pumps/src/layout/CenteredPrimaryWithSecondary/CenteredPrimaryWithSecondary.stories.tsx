import type { Meta, StoryObj } from '@storybook/react-vite'

import { CenteredPrimaryWithSecondary } from './CenteredPrimaryWithSecondary.tsx'

const meta = { component: CenteredPrimaryWithSecondary } satisfies Meta<
  typeof CenteredPrimaryWithSecondary
>

export default meta

type Story = StoryObj<typeof meta>
export const Primary: Story = {
  args: {
    header: 'Primary Column Header',
    footer: 'Primary Column Footer',
    primary: {
      children:
        'This is the primary column. It can contain any content you like, such as text, images, or other components.',
      maxWidth: 270,
      minWidth: 200,
    },
    secondary: {
      children:
        'This is the secondary column. It can also contain any content you like, such as text, images, or other components.',
      maxWidth: 270,
      minWidth: 200,
    },
  },
}
