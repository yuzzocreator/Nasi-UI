import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CodeBlock } from './code-block'

describe('CodeBlock', () => {
  it('renders code and language label', () => {
    render(<CodeBlock code="const x = 1" language="ts" showCopy={false} />)
    expect(screen.getByText('ts')).toBeInTheDocument()
    expect(screen.getByText('const x = 1')).toBeInTheDocument()
  })
})
