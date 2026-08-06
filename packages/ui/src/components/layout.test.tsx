import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Container, Stack, Grid } from './layout'

describe('layout primitives', () => {
  it('renders Container children', () => {
    render(
      <Container>
        <p>Content</p>
      </Container>,
    )
    expect(screen.getByText('Content')).toBeInTheDocument()
  })

  it('renders Stack and Grid', () => {
    render(
      <Stack gap="sm">
        <Grid cols={2}>
          <div>A</div>
          <div>B</div>
        </Grid>
      </Stack>,
    )
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('B')).toBeInTheDocument()
  })
})
