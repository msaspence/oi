import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../../controls/Button/Button.tsx'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { Typography } from '../Typography.tsx'
import {
  TableList,
  TableListBody,
  TableListHeader,
  TableListRow,
} from './index.ts'

const meta: Meta<typeof TableList> = {
  title: 'Display/TableList',
  component: TableList,
  tags: ['autodocs'],
  argTypes: {},
}
export default meta

type Story = StoryObj<typeof TableList>

export const Default: Story = {
  args: {},
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <TableList>
          <TableListHeader>Header Content</TableListHeader>
          <TableListBody>
            <TableListRow>
              <MyRow row={1} />
            </TableListRow>
            <TableListRow>
              <MyRow row={2} />
            </TableListRow>
            <TableListRow>
              <MyRow row={3} />
            </TableListRow>
            <TableListRow>
              <MyRow row={4} />
            </TableListRow>
          </TableListBody>
        </TableList>
      </StorybookExample>
    )
  },
}

function MyRow({ row }: { row: number }) {
  return (
    <>
      <div>
        <Typography as="div" block variant="entityHeading">
          Entity Row {row}
        </Typography>
        <Typography as="div" block variant="body">
          Entity Row {row}
        </Typography>
      </div>
      <Button size="sm" variant="outline">
        Edit
      </Button>
    </>
  )
}
