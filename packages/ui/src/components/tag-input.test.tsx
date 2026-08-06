import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TagInput } from './tag-input'

describe('TagInput', () => {
  it('renders default tags', () => {
    render(<TagInput defaultValue={['react', 'ui']} />)
    expect(screen.getByText('react')).toBeInTheDocument()
    expect(screen.getByText('ui')).toBeInTheDocument()
  })

  it('adds a tag on Enter', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<TagInput defaultValue={[]} onValueChange={onValueChange} placeholder="Add tag…" />)

    await user.type(screen.getByPlaceholderText('Add tag…'), 'design{Enter}')
    expect(onValueChange).toHaveBeenCalledWith(['design'])
  })
})
