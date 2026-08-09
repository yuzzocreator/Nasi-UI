import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Empty } from './empty'
import { Button } from './button'

describe('Empty', () => {
  it('renders title, description, and action', () => {
    render(
      <Empty
        title="No results"
        description="Try a different filter."
        action={<Button>Reset</Button>}
      />,
    )

    expect(screen.getByText('No results')).toBeInTheDocument()
    expect(screen.getByText('Try a different filter.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument()
  })
})
