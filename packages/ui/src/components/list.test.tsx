import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { List, ListItem } from './list'

describe('List', () => {
  it('renders list items with titles', () => {
    render(
      <List>
        <ListItem title="Inbox" description="3 unread" />
        <ListItem title="Sent" />
      </List>,
    )

    expect(screen.getByText('Inbox')).toBeInTheDocument()
    expect(screen.getByText('3 unread')).toBeInTheDocument()
    expect(screen.getByText('Sent')).toBeInTheDocument()
  })
})
