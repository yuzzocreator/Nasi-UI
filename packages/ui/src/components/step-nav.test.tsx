import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { StepNav } from './step-nav'

describe('StepNav', () => {
  it('renders progress steps', () => {
    render(
      <StepNav
        currentStep={1}
        steps={[
          { id: 'account', title: 'Account' },
          { id: 'plan', title: 'Plan' },
          { id: 'confirm', title: 'Confirm' },
        ]}
      />,
    )

    expect(screen.getByRole('navigation', { name: 'Progress' })).toBeInTheDocument()
    expect(screen.getByText('Account')).toBeInTheDocument()
    expect(screen.getByText('Plan')).toBeInTheDocument()
  })
})
