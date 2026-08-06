import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SpinnerOverlay } from './spinner-overlay'

describe('SpinnerOverlay', () => {
  it('renders when visible', () => {
    render(<SpinnerOverlay visible label="Loading…" />)
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', 'Loading…')
    expect(screen.getByText('Loading…')).toBeInTheDocument()
  })

  it('returns null when hidden', () => {
    const { container } = render(<SpinnerOverlay visible={false} />)
    expect(container).toBeEmptyDOMElement()
  })
})
