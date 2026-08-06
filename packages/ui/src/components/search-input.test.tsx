import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchInput } from './search-input'

describe('SearchInput', () => {
  it('renders search field', () => {
    render(<SearchInput aria-label="Search" placeholder="Find…" />)
    expect(screen.getByLabelText('Search')).toBeInTheDocument()
  })

  it('shows clear button when value is set', async () => {
    const user = userEvent.setup()
    const onClear = vi.fn()
    render(<SearchInput aria-label="Search" value="button" onChange={() => {}} onClear={onClear} />)

    await user.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(onClear).toHaveBeenCalled()
  })
})
