import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'

import { ComboTags } from './ComboTags.tsx'

const mockOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
]

describe('ComboTags', () => {
  it('renders placeholder when no values are provided', () => {
    expect.assertions(1)
    render(
      <ComboTags options={mockOptions} placeholder="Add tags" value={[]} />,
    )
    expect(screen.getByText('Add tags')).toBeVisible()
  })

  it('renders existing tags', () => {
    expect.assertions(2)
    render(<ComboTags options={mockOptions} value={['option1', 'option2']} />)
    expect(screen.getByText('Option 1')).toBeVisible()
    expect(screen.getByText('Option 2')).toBeVisible()
  })

  it('renders Add button when tags exist', () => {
    expect.assertions(1)
    render(<ComboTags options={mockOptions} value={['option1']} />)
    expect(screen.getByText('Add')).toBeVisible()
  })

  it('renders custom add label', () => {
    expect.assertions(1)
    render(
      <ComboTags
        addLabel="New Tag"
        options={mockOptions}
        value={['option1']}
      />,
    )
    expect(screen.getByText('New Tag')).toBeVisible()
  })

  it('calls onChange when adding a tag from placeholder', async () => {
    expect.assertions(1)
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <ComboTags
        onChange={onChange}
        options={mockOptions}
        placeholder="Add tags"
        value={[]}
      />,
    )

    const placeholderButton = screen.getByText('Add tags')
    await user.click(placeholderButton)

    const option = screen.getByText('Option 1')
    await user.click(option)
    expect(onChange.mock.calls[0]?.[0]).toEqual(['option1'])
  })

  it('calls onChange when adding a new tag via Add button', async () => {
    expect.assertions(1)
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <ComboTags
        onChange={onChange}
        options={mockOptions}
        value={['option1']}
      />,
    )

    const addButton = screen.getByText('Add')
    await user.click(addButton)

    const option = screen.getByText('Option 2')
    await user.click(option)
    expect(onChange.mock.calls[0]?.[0]).toEqual(['option1', 'option2'])
  })

  it('calls onChange when removing a tag', async () => {
    expect.assertions(1)
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <ComboTags
        onChange={onChange}
        options={mockOptions}
        value={['option1', 'option2']}
      />,
    )

    const removeButton = screen.getAllByLabelText('Remove')[0] as HTMLElement
    await user.click(removeButton)

    expect(onChange.mock.calls[0]?.[0]).toEqual(['option2'])
  })

  it('calls onChange when editing a tag', async () => {
    expect.assertions(1)
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <ComboTags
        onChange={onChange}
        options={mockOptions}
        value={['option1', 'option2', 'option3']}
      />,
    )

    const tagButton = screen.getByText('Option 2')
    await user.click(tagButton)

    const option = screen.getByText('Option 4')
    await user.click(option)
    expect(onChange.mock.calls[0]?.[0]).toEqual([
      'option1',
      'option4',
      'option3',
    ])
  })

  it('filters out selected options from available choices', async () => {
    expect.assertions(4)
    const user = userEvent.setup()
    render(<ComboTags options={mockOptions} value={['option1', 'option2']} />)

    const addButton = screen.getByText('Add')
    await user.click(addButton)

    // Check that Options 3 and 4 are available (not already selected)
    expect(screen.getByText('Option 3')).toBeVisible()
    expect(screen.getByText('Option 4')).toBeVisible()
    const dropdown = screen.getByRole('listbox')
    expect(dropdown).not.toHaveTextContent('Option 1')
    expect(dropdown).not.toHaveTextContent('Option 2')
  })

  it('shows all available options when no tags are selected', async () => {
    expect.assertions(4)
    const user = userEvent.setup()
    render(
      <ComboTags options={mockOptions} placeholder="Add tags" value={[]} />,
    )

    const placeholderButton = screen.getByText('Add tags')
    await user.click(placeholderButton)

    expect(screen.getByText('Option 1')).toBeInTheDocument()
    expect(screen.getByText('Option 2')).toBeInTheDocument()
    expect(screen.getByText('Option 3')).toBeInTheDocument()
    expect(screen.getByText('Option 4')).toBeInTheDocument()
  })

  it('handles empty options array', () => {
    expect.assertions(1)
    render(<ComboTags options={[]} placeholder="No options" value={[]} />)
    expect(screen.getByText('No options')).toBeInTheDocument()
  })
})
