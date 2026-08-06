import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MetricCard } from './metric-card'

describe('MetricCard', () => {
  it('renders label, value, and change', () => {
    render(<MetricCard label="Revenue" value="$12k" change="+8%" trend="up" />)
    expect(screen.getByText('Revenue')).toBeInTheDocument()
    expect(screen.getByText('$12k')).toBeInTheDocument()
    expect(screen.getByText('+8%')).toBeInTheDocument()
  })
})
