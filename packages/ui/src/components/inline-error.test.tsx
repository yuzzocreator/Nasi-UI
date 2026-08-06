import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { InlineError } from './inline-error'

describe('InlineError', () => {
  it('renders message as alert', () => {
    render(<InlineError message="Required field" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Required field')
  })

  it('returns null when empty', () => {
    const { container } = render(<InlineError />)
    expect(container).toBeEmptyDOMElement()
  })
})
