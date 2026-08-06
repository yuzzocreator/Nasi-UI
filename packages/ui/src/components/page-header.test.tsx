import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PageHeader } from './page-header'
import { Button } from './button'

describe('PageHeader', () => {
  it('renders title, description, and actions', () => {
    render(
      <PageHeader title="Settings" description="Manage account" actions={<Button>Save</Button>} />,
    )

    expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument()
    expect(screen.getByText('Manage account')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  it('renders breadcrumbs', () => {
    render(
      <PageHeader
        title="Profile"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Profile' }]}
      />,
    )

    expect(screen.getByRole('navigation', { name: 'breadcrumb' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('heading', { name: 'Profile' })).toBeInTheDocument()
  })
})
