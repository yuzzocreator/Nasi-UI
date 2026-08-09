import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Separator } from './separator'

describe('Separator', () => {
  it('renders horizontal separator by default', () => {
    const { container } = render(<Separator />)
    const el = container.firstElementChild
    expect(el).toBeTruthy()
    expect(el).toHaveAttribute('data-orientation', 'horizontal')
  })
})
