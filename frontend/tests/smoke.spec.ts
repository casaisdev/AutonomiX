import { test, expect } from '@playwright/test'

test('production build loads without console errors and shows connect wallet', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (err) => errors.push(err.message))

  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'AutonomiX' })).toBeVisible()
  await expect(page.getByRole('button', { name: /connect wallet/i })).toBeVisible()
  await page.waitForLoadState('networkidle')

  expect(errors).toEqual([])
})
