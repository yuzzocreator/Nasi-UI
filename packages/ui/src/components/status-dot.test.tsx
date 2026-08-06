import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { StatusDot } from './status-dot'

describe('StatusDot', () => {
  it('renders online status indicator', () => {
    const { container } = render(<StatusDot status="online" aria-label="Online" />)
    expect(container.querySelector('.bg-emerald-500')).toBeTruthy()
  })

  it('supports pulse animation class', () => {
    const { container } = render(<StatusDot pulse status="busy" />)
    expect(container.querySelector('.animate-ping')).toBeTruthy()
  })
})
