import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Banner } from './banner'

describe('Banner', () => {
  it('renders announcement content', () => {
    render(<Banner>Maintenance tonight</Banner>)
    expect(screen.getByRole('status')).toHaveTextContent('Maintenance tonight')
  })

  it('can be dismissed', async () => {
    const user = userEvent.setup()
    render(
      <Banner dismissible>
        Dismiss me
      </Banner>,
    )

    await user.click(screen.getByRole('button', { name: 'Dismiss' }))
    expect(screen.queryByText('Dismiss me')).not.toBeInTheDocument()
  })
})
