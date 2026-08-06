import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { LogoCloud } from './logo-cloud'

describe('LogoCloud', () => {
  it('renders logo names and title', () => {
    render(<LogoCloud title="Trusted by" logos={[{ name: 'Acme' }, { name: 'Globex' }]} />)

    expect(screen.getByText('Trusted by')).toBeInTheDocument()
    expect(screen.getByText('Acme')).toBeInTheDocument()
    expect(screen.getByText('Globex')).toBeInTheDocument()
  })
})
