import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { KeyValueList } from './KeyValueList.tsx'
import { KeyValueListKey } from './KeyValueListKey.tsx'
import { KeyValueListRow } from './KeyValueListRow.tsx'
import { KeyValueListValue } from './KeyValueListValue.tsx'

describe('KeyValueList', () => {
  it('renders key-value pairs from values prop', () => {
    expect.assertions(4)
    render(
      <KeyValueList values={{ Name: 'John Doe', Email: 'john@example.com' }} />,
    )
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
  })

  it('renders custom children', () => {
    expect.assertions(4)
    render(
      <KeyValueList>
        <KeyValueListRow>
          <KeyValueListKey>Custom Key</KeyValueListKey>
          <KeyValueListValue>Custom Value</KeyValueListValue>
        </KeyValueListRow>
      </KeyValueList>,
    )
    expect(screen.getByText('Custom Key')).toBeInTheDocument()
    expect(screen.getByText('Custom Value')).toBeInTheDocument()
    expect(screen.queryByText('Name')).not.toBeInTheDocument()
    expect(screen.queryByText('Email')).not.toBeInTheDocument()
  })

  it('renders array values as separate divs', () => {
    expect.assertions(3)
    render(<KeyValueList values={{ Items: ['Item 1', 'Item 2', 'Item 3'] }} />)
    expect(screen.getByText('Item 1')).toBeInTheDocument()
    expect(screen.getByText('Item 2')).toBeInTheDocument()
    expect(screen.getByText('Item 3')).toBeInTheDocument()
  })

  it('renders ReactNode values', () => {
    expect.assertions(2)
    render(
      <KeyValueList
        values={{ Status: <span data-testid="status-badge">Active</span> }}
      />,
    )
    expect(screen.getByText('Status')).toBeInTheDocument()
    expect(screen.getByTestId('status-badge')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    expect.assertions(1)
    const { container } = render(
      <KeyValueList className="custom-class" values={{ Key: 'Value' }} />,
    )
    expect(container.querySelector('.custom-class')).toBeInTheDocument()
  })

  it('renders empty string values', () => {
    expect.assertions(2)
    render(<KeyValueList values={{ Name: 'John', MiddleName: '' }} />)
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('MiddleName')).toBeInTheDocument()
  })
})
