import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Alert, AlertDescription, AlertTitle } from './alert'

describe('Alert', () => {
  it('renders alert content', () => {
    render(
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Something changed.</AlertDescription>
      </Alert>,
    )

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Heads up')).toBeInTheDocument()
    expect(screen.getByText('Something changed.')).toBeInTheDocument()
  })

  it('applies destructive variant', () => {
    render(<Alert variant="destructive">Danger</Alert>)
    expect(screen.getByRole('alert')).toHaveClass('text-destructive')
  })
})
