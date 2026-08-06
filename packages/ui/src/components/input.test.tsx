import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Input } from './input'

describe('Input', () => {
  it('renders with accessible label via aria-label', () => {
    render(<Input aria-label="Email" placeholder="you@example.com" />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })

  it('can be disabled', () => {
    render(<Input aria-label="Name" disabled />)
    expect(screen.getByLabelText('Name')).toBeDisabled()
  })
})
