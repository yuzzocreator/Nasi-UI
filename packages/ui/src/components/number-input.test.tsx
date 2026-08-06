import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NumberInput } from './number-input'

describe('NumberInput', () => {
  it('increments and decrements value', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<NumberInput defaultValue={2} min={0} max={5} onValueChange={onValueChange} />)

    await user.click(screen.getByRole('button', { name: 'Increase' }))
    expect(onValueChange).toHaveBeenLastCalledWith(3)

    await user.click(screen.getByRole('button', { name: 'Decrease' }))
    expect(onValueChange).toHaveBeenLastCalledWith(2)
  })

  it('disables decrease at min', () => {
    render(<NumberInput defaultValue={0} min={0} max={5} />)
    expect(screen.getByRole('button', { name: 'Decrease' })).toBeDisabled()
  })
})
