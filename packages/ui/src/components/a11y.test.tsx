import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { Alert, AlertDescription, AlertTitle } from './alert'
import { Badge } from './badge'
import { Banner } from './banner'
import { Button } from './button'
import { Card, CardContent, CardHeader, CardTitle } from './card'
import { Empty } from './empty'
import { InlineError } from './inline-error'
import { Input } from './input'
import { MetricCard } from './metric-card'

async function expectNoSeriousViolations(container: HTMLElement) {
  const results = await axe(container)
  expect(
    results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious'),
  ).toEqual([])
}

describe('a11y smoke', () => {
  it('Button has no serious axe violations', async () => {
    const { container } = render(<Button>Continue</Button>)
    await expectNoSeriousViolations(container)
  })

  it('Input with label has no serious axe violations', async () => {
    const { container } = render(<Input aria-label="Email" />)
    await expectNoSeriousViolations(container)
  })

  it('Banner has no serious axe violations', async () => {
    const { container } = render(<Banner>System update scheduled</Banner>)
    await expectNoSeriousViolations(container)
  })

  it('InlineError has no serious axe violations', async () => {
    const { container } = render(<InlineError message="Required" />)
    await expectNoSeriousViolations(container)
  })

  it('Alert has no serious axe violations', async () => {
    const { container } = render(
      <Alert>
        <AlertTitle>Notice</AlertTitle>
        <AlertDescription>All systems normal.</AlertDescription>
      </Alert>,
    )
    await expectNoSeriousViolations(container)
  })

  it('Empty has no serious axe violations', async () => {
    const { container } = render(<Empty title="No items" description="Nothing here yet." />)
    await expectNoSeriousViolations(container)
  })

  it('Card has no serious axe violations', async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Overview</CardTitle>
        </CardHeader>
        <CardContent>Details</CardContent>
      </Card>,
    )
    await expectNoSeriousViolations(container)
  })

  it('Badge has no serious axe violations', async () => {
    const { container } = render(<Badge>Stable</Badge>)
    await expectNoSeriousViolations(container)
  })

  it('MetricCard has no serious axe violations', async () => {
    const { container } = render(<MetricCard label="Users" value="1,204" change="+4%" trend="up" />)
    await expectNoSeriousViolations(container)
  })
})
