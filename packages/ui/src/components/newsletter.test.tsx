import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Newsletter } from './newsletter'

describe('Newsletter', () => {
  it('renders title and subscribe control', () => {
    render(<Newsletter />)
    expect(screen.getByText('Stay in the loop')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
  })

  it('calls onSubscribe with email', async () => {
    const user = userEvent.setup()
    const onSubscribe = vi.fn().mockResolvedValue(undefined)
    render(<Newsletter onSubscribe={onSubscribe} />)

    await user.type(screen.getByPlaceholderText('you@company.com'), 'dev@nasiui.dev')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))

    expect(onSubscribe).toHaveBeenCalledWith('dev@nasiui.dev')
  })
})
