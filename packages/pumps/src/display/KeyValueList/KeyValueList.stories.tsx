import type { Meta, StoryObj } from '@storybook/react'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { Typography } from '../Typography.tsx'
import { KeyValueList } from './KeyValueList.tsx'
import { KeyValueListKey } from './KeyValueListKey.tsx'
import { KeyValueListRow } from './KeyValueListRow.tsx'
import { KeyValueListValue } from './KeyValueListValue.tsx'

const meta: Meta<typeof KeyValueList> = {
  title: 'Display/KeyValueList',
  component: KeyValueList,
  tags: ['autodocs'],
  argTypes: {},
}
export default meta

type Story = StoryObj<typeof KeyValueList>

export const Default: Story = {
  args: {},
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <KeyValueList
          values={{
            Name: 'John Doe',
            Email: 'john.doe@example.com',
            Phone: '+1 (555) 123-4567',
            Status: 'Active',
          }}
        />
      </StorybookExample>
    )
  },
}

export const WithCustomChildren: Story = {
  args: {},
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <KeyValueList>
          <KeyValueListRow>
            <KeyValueListKey>Product Name</KeyValueListKey>
            <KeyValueListValue>
              <Typography variant="entityHeading">Premium Widget</Typography>
            </KeyValueListValue>
          </KeyValueListRow>
          <KeyValueListRow>
            <KeyValueListKey>Price</KeyValueListKey>
            <KeyValueListValue>$99.99</KeyValueListValue>
          </KeyValueListRow>
          <KeyValueListRow>
            <KeyValueListKey>Availability</KeyValueListKey>
            <KeyValueListValue>
              <Typography variant="body">In Stock</Typography>
            </KeyValueListValue>
          </KeyValueListRow>
          <KeyValueListRow>
            <KeyValueListKey>Shipping</KeyValueListKey>
            <KeyValueListValue>Free</KeyValueListValue>
          </KeyValueListRow>
        </KeyValueList>
      </StorybookExample>
    )
  },
}

export const MixedContent: Story = {
  args: {},
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <KeyValueList
          values={{
            'Order ID': '#12345',
            Date: new Date().toLocaleDateString(),
            Total: '$249.99',
            Items: '3',
            'Payment Method': 'Credit Card',
          }}
        />
      </StorybookExample>
    )
  },
}

export const LongValues: Story = {
  args: {},
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <KeyValueList
          values={{
            Description:
              'This is a very long description that demonstrates how the component handles longer text content in the value field.',
            'Shipping Address':
              '123 Main Street, Apartment 4B, Springfield, IL 62701, United States',
            Notes:
              'Please handle with care. This is a fragile item and should be delivered during business hours only.',
          }}
        />
      </StorybookExample>
    )
  },
}

export const EmptyValues: Story = {
  args: {},
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <KeyValueList
          values={{
            Name: 'John Doe',
            'Middle Name': '',
            Email: 'john@example.com',
            'Phone Number': '',
            Address: '123 Main St',
          }}
        />
      </StorybookExample>
    )
  },
}

export const ArrayValues: Story = {
  args: {},
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <KeyValueList
          values={{
            Names: ['John Doe', 'Jane Doe', 'Jim Beam'],
            Emails: ['john.doe@example.com', 'jane.doe@example.com'],
            Phones: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
            Addresses: ['123 Main St', '456 Elm St'],
          }}
        />
      </StorybookExample>
    )
  },
}
