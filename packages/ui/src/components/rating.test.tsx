import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Rating } from './rating'

describe('Rating', () => {
  it('renders max stars', () => {
    render(<Rating max={5} defaultValue={0} />)
    expect(screen.getAllByRole('radio')).toHaveLength(5)
  })

  it('calls onValueChange when a star is clicked', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Rating defaultValue={0} onValueChange={onValueChange} />)

    await user.click(screen.getByRole('radio', { name: '4 stars' }))
    expect(onValueChange).toHaveBeenCalledWith(4)
  })
})
