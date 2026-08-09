import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Spinner } from './spinner'

describe('Spinner', () => {
  it('renders animated loader icon', () => {
    const { container } = render(<Spinner aria-label="Loading" />)
    const svg = container.querySelector('svg')
    expect(svg).toBeTruthy()
    expect(svg).toHaveClass('animate-spin')
  })
})
