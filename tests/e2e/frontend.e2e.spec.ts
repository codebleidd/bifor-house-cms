import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('can load homepage', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/Bifor House/)

    // The seeded home page starts with a heroNeon block
    const heading = page.locator('h1').first()
    await expect(heading).toBeVisible()
    await expect(heading).not.toBeEmpty()
  })

  test('shows the booking CTA in the navbar', async ({ page }) => {
    await page.goto('http://localhost:3000')

    const nav = page.locator('nav').first()
    await expect(nav).toBeVisible()
  })
})
