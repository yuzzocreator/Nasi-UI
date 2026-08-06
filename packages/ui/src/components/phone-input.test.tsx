import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PhoneInput } from './phone-input'

describe('PhoneInput', () => {
  it('renders country code and tel input', () => {
    render(<PhoneInput aria-label="Phone" countryCode="+44" />)
    expect(screen.getByText('+44')).toBeInTheDocument()
    expect(screen.getByLabelText('Phone')).toHaveAttribute('type', 'tel')
  })
})
