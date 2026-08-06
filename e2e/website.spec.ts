import { expect, test } from '@playwright/test'

test.describe('website smoke', () => {
  test('home page loads with brand and primary CTA', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: /Build interfaces/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /Browse Components/i })).toBeVisible()
  })

  test('components page is reachable', async ({ page }) => {
    await page.goto('/components')
    await expect(page).toHaveURL(/\/components/)
    await expect(page.getByRole('heading', { name: 'Components' })).toBeVisible({
      timeout: 30_000,
    })
  })
})
