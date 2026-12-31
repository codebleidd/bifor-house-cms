import { expect, test, type Page } from '@playwright/test'

/** Needs the seeded pages (`pnpm seed`). The API is stubbed, so no email is ever sent. */
async function stubBookingApi(page: Page, status = 200, body: object = { ok: true }) {
  const submissions: Record<string, unknown>[] = []
  await page.route('**/api/booking', async (route) => {
    submissions.push(route.request().postDataJSON())
    await route.fulfill({ status, json: body })
  })
  return submissions
}

async function openForm(page: Page) {
  await page.goto('/')
  await page
    .locator('main')
    .getByRole('button', { name: /ZAREZERWUJ/ })
    .first()
    .click()
  return page.getByRole('dialog')
}

async function fillRequiredFields(page: Page) {
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('Imię i nazwisko').fill('Anna Nowak')
  await dialog.getByLabel('Telefon').fill('600 700 800')
  await dialog.getByLabel('Data', { exact: true }).fill('2099-01-15')
}

test.describe('Booking Request form', () => {
  test('sends everything the guest entered and says it is not confirmed yet', async ({ page }) => {
    const submissions = await stubBookingApi(page)
    const dialog = await openForm(page)
    await fillRequiredFields(page)
    await dialog.getByLabel(/E-mail/).fill('anna@example.com')
    await dialog.getByLabel(/Godzina/).fill('20:30')
    await dialog.getByLabel(/Dodatkowe informacje/).fill('Urodziny')
    await dialog.getByRole('button', { name: 'WYŚLIJ ZGŁOSZENIE' }).click()

    await expect(dialog).toContainText('To jeszcze nie jest potwierdzona rezerwacja')
    expect(submissions).toEqual([
      {
        name: 'Anna Nowak',
        phone: '600 700 800',
        email: 'anna@example.com',
        date: '2099-01-15',
        time: '20:30',
        people: '2',
        activity: 'Konsole PS5',
        details: 'Urodziny',
        website: '',
      },
    ])
  })

  test('can be sent with only the required fields', async ({ page }) => {
    const submissions = await stubBookingApi(page)
    const dialog = await openForm(page)
    await fillRequiredFields(page)
    await dialog.getByRole('button', { name: 'WYŚLIJ ZGŁOSZENIE' }).click()

    await expect(dialog).toContainText('Otrzymaliśmy Twoje zgłoszenie')
    expect(submissions).toHaveLength(1)
  })

  test('shows why the server refused and keeps what the guest typed', async ({ page }) => {
    await stubBookingApi(page, 429, { ok: false, error: 'Spróbuj ponownie później.' })
    const dialog = await openForm(page)
    await fillRequiredFields(page)
    await dialog.getByRole('button', { name: 'WYŚLIJ ZGŁOSZENIE' }).click()

    await expect(dialog.getByRole('alert')).toHaveText('Spróbuj ponownie później.')
    await expect(dialog.getByLabel('Imię i nazwisko')).toHaveValue('Anna Nowak')
  })

  test('fits a small phone: the submit button can be scrolled into view', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 600 })
    const dialog = await openForm(page)
    const submit = dialog.getByRole('button', { name: 'WYŚLIJ ZGŁOSZENIE' })
    await submit.scrollIntoViewIfNeeded()

    await expect(submit).toBeInViewport({ ratio: 1 })
  })

  test('fills a phone screen and keeps the close button in reach while scrolling', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 664 })
    const dialog = await openForm(page)
    expect(await dialog.boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 664 })

    await dialog.getByRole('button', { name: 'WYŚLIJ ZGŁOSZENIE' }).scrollIntoViewIfNeeded()
    await expect(dialog.getByRole('button', { name: 'Zamknij' })).toBeInViewport({ ratio: 1 })
  })

  test('stays above the on-screen keyboard, with the last field and submit in reach', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 664 })
    const dialog = await openForm(page)
    const details = dialog.getByLabel(/Dodatkowe informacje/)
    await details.focus()

    // Phones report the keyboard only by shrinking the visual viewport.
    await page.evaluate(() => {
      Object.defineProperty(window.visualViewport, 'height', { value: 330 })
      window.visualViewport?.dispatchEvent(new Event('resize'))
    })
    const bottom = async (el: typeof details) => {
      const box = await el.boundingBox()
      return box ? Math.floor(box.y + box.height) : Infinity // ignore sub-pixel rounding
    }
    await expect.poll(() => bottom(dialog)).toBe(330)
    expect(await bottom(details)).toBeLessThanOrEqual(330)

    const submit = dialog.getByRole('button', { name: 'WYŚLIJ ZGŁOSZENIE' })
    await submit.scrollIntoViewIfNeeded()
    expect(await bottom(submit)).toBeLessThanOrEqual(330)
  })

  test('sets the number of people with the plus and minus buttons', async ({ page }) => {
    const submissions = await stubBookingApi(page)
    const dialog = await openForm(page)
    await fillRequiredFields(page)
    const fewer = dialog.getByRole('button', { name: 'Mniej osób' })
    await fewer.click()
    await expect(dialog.getByLabel('Osoby')).toHaveValue('1')
    await expect(fewer).toBeDisabled()
    await dialog.getByRole('button', { name: 'Więcej osób' }).click({ clickCount: 3 })
    await dialog.getByRole('button', { name: 'WYŚLIJ ZGŁOSZENIE' }).click()

    await expect(dialog).toContainText('Otrzymaliśmy Twoje zgłoszenie')
    expect(submissions[0].people).toBe('4')
  })

  test('names the data controller and opens the privacy policy in a new tab', async ({ page }) => {
    const dialog = await openForm(page)
    await expect(dialog).toContainText('Fenrir Michał Tombarkiewicz')

    const popup = page.waitForEvent('popup')
    await dialog.getByRole('link', { name: /Polityce prywatności/ }).click()
    await expect((await popup).locator('h1')).toHaveText('Polityka prywatności')
  })
})

test('the footer links to the privacy policy', async ({ page }) => {
  await page.goto('/')
  await page.locator('footer').getByRole('link', { name: 'Polityka prywatności' }).click()

  await expect(page.locator('h1')).toHaveText('Polityka prywatności')
  await expect(page.locator('main')).toContainText('6772354787')
})

test('nothing is requested from Google Maps until the visitor asks for the map', async ({
  page,
}) => {
  const googleRequests: string[] = []
  await page.route(/google\.com/, async (route) => {
    googleRequests.push(route.request().url())
    await route.fulfill({ contentType: 'text/html', body: 'mapa' })
  })
  await page.goto('/')
  const showMap = page.getByRole('button', { name: 'Pokaż mapę' })
  await showMap.scrollIntoViewIfNeeded()
  await page.waitForLoadState('networkidle')
  expect(googleRequests).toEqual([])

  await showMap.click()
  await expect(page.locator('iframe[src*="google.com/maps"]')).toBeVisible()
  await expect.poll(() => googleRequests.length).toBeGreaterThan(0)
})
