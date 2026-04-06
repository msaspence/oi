import { render, screen } from '@testing-library/react'

import { Tag } from './Tag.tsx'

describe('Tag', () => {
  it('renders the tag text', () => {
    expect.assertions(1)
    render(<Tag>Test Tag</Tag>)
    expect(screen.getByText('Test Tag')).toBeInTheDocument()
  })

  it('calls onRemove when remove button is clicked', () => {
    expect.assertions(2)
    const handleRemove = vi.fn()
    render(
      <Tag onRemove={handleRemove} removable>
        Removable Tag
      </Tag>,
    )
    expect(screen.getByText('Removable Tag')).toBeInTheDocument()
    const removeButton = screen.getByLabelText('Remove')
    removeButton.click()
    expect(handleRemove).toHaveBeenCalledTimes(1)
  })
})
