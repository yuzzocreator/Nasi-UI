import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { Button } from './button'
import { Input } from './input'
import { Banner } from './banner'
import { InlineError } from './inline-error'

describe('a11y smoke', () => {
  it('Button has no serious axe violations', async () => {
    const { container } = render(<Button>Continue</Button>)
    const results = await axe(container)
    expect(
      results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious'),
    ).toEqual([])
  })

  it('Input with label has no serious axe violations', async () => {
    const { container } = render(<Input aria-label="Email" />)
    const results = await axe(container)
    expect(
      results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious'),
    ).toEqual([])
  })

  it('Banner has no serious axe violations', async () => {
    const { container } = render(<Banner>System update scheduled</Banner>)
    const results = await axe(container)
    expect(
      results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious'),
    ).toEqual([])
  })

  it('InlineError has no serious axe violations', async () => {
    const { container } = render(<InlineError message="Required" />)
    const results = await axe(container)
    expect(
      results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious'),
    ).toEqual([])
  })
})
