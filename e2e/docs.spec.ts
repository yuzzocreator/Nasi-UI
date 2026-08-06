import { expect, test } from '@playwright/test'

test.describe('docs smoke', () => {
  test('docs introduction loads from /docs', async ({ page }) => {
    await page.goto('/docs')
    await expect(page.getByRole('heading', { name: /Introduction/i })).toBeVisible({
      timeout: 30_000,
    })
  })

  test('introduction page loads', async ({ page }) => {
    await page.goto('/docs/introduction')
    await expect(page.getByRole('heading', { name: /Introduction/i })).toBeVisible({
      timeout: 30_000,
    })
    await expect(page.getByText(/copy-paste/i).first()).toBeVisible()
  })
})
