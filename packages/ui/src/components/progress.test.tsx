import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Progress } from './progress'

describe('Progress', () => {
  it('renders progress indicator', () => {
    const { container } = render(<Progress value={40} />)
    expect(container.querySelector('[data-state]')).toBeTruthy()
  })
})
