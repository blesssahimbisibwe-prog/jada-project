import { test, expect, type Page } from '@playwright/test'

const BASE = process.env.BASE_PATH ?? '/jada-project/'

/** During the bag change both bags exist briefly; wait for the swap to settle. */
async function expectBag(page: Page, weight: string) {
  await expect(page.getByTestId('bag-weight')).toHaveCount(1)
  await expect(page.getByTestId('bag-weight')).toHaveText(weight)
}

async function open(page: Page) {
  const external: string[] = []
  page.on('request', (r) => {
    const u = new URL(r.url())
    if (u.hostname !== 'localhost' && u.protocol !== 'data:') external.push(r.url())
  })
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto('./')
  return { external, errors }
}

test('roof to footer: bag and first action above the fold, assets under the subpath, footer explicit', async ({ page }) => {
  const { external, errors } = await open(page)
  const vp = page.viewportSize()!

  const bag = page.getByTestId('bag-image')
  const review = page.getByRole('button', { name: 'Review order' })
  await expect(bag).toBeVisible()
  for (const el of [bag, review]) {
    const box = (await el.boundingBox())!
    expect(box.y + box.height).toBeLessThanOrEqual(vp.height)
  }
  await expect(page.getByText('Independent redesign concept').first()).toBeVisible()

  // Every anchor link points at an element on the page.
  const hrefs = await page.locator('a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))
  for (const h of new Set(hrefs)) expect(await page.locator(h).count(), h).toBe(1)
  // No other links at all (no dead or outbound links).
  expect(await page.locator('a:not([href^="#"])').count()).toBe(0)

  // Scroll through every section to the footer.
  for (const id of ['#gifting', '#business', '#sessions', '#sourcing']) {
    await page.locator(id).scrollIntoViewIfNeeded()
    await expect(page.locator(id)).toBeInViewport()
  }
  const footer = page.locator('footer')
  await footer.scrollIntoViewIfNeeded()
  await expect(footer).toContainText('takes no orders')

  // Images resolve under the deployment subpath and actually load.
  const imgs = await page.locator('img').evaluateAll((els) =>
    (els as HTMLImageElement[]).map((i) => ({ src: i.currentSrc || i.src, w: i.naturalWidth })),
  )
  expect(imgs.length).toBeGreaterThanOrEqual(2)
  for (const i of imgs) {
    expect(new URL(i.src).pathname.startsWith(BASE)).toBe(true)
    expect(i.w).toBeGreaterThan(0)
  }
  const favicon = await page.locator('link[rel="icon"]').getAttribute('href')
  expect(favicon?.startsWith(BASE)).toBe(true)
  expect((await page.request.get(new URL(favicon!, page.url()).href)).status()).toBe(200)

  // No horizontal overflow, no external requests, no errors.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  expect(external).toEqual([])
  expect(errors).toEqual([])
})

test('copy has no em or en dashes and the preview is noindex', async ({ page }) => {
  await open(page)
  await page.getByRole('button', { name: 'Read the sample issue' }).click()
  const text = await page.evaluate(() => document.body.innerText)
  expect(text).not.toMatch(/[–—]/)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
})

test('switching size updates the weight marking and the roast options', async ({ page }) => {
  await open(page)
  await page.getByRole('radio', { name: '1kg', exact: true }).first().check()
  await expectBag(page, '1kg')
  await expect(page.locator('.marking')).toHaveCount(1)
  await expect(page.locator('.marking')).toHaveText('1kg')
  const espresso = page.getByRole('radio', { name: 'Espresso roast' })
  await expect(espresso).toHaveCount(1)
  await page.getByRole('radio', { name: 'Espresso roast', exact: true }).first().check()
  await expect(espresso).toBeChecked()

  // Espresso is not offered for 250g in the sample data, so the roast falls back.
  await page.locator('#counter').getByRole('radio', { name: '250g', exact: true }).first().check()
  await expectBag(page, '250g')
  await expect(page.getByRole('radio', { name: 'Espresso roast' })).toHaveCount(0)
  await expect(page.locator('input[name="roast"]:checked')).toHaveValue('medium')

  await page.getByRole('radio', { name: 'Dark roast', exact: true }).first().check()
  await expect(page.locator('input[name="roast"]:checked')).toHaveValue('dark')
})

test('review and edit the counter slip; focus returns when it closes', async ({ page }) => {
  await open(page)
  await page.locator('#counter').getByRole('radio', { name: '500g', exact: true }).first().check()
  const review = page.getByRole('button', { name: 'Review order' })
  await review.click()

  const dialog = page.getByRole('dialog', { name: 'Review your order' })
  await expect(dialog).toBeVisible()
  await expect(page.locator('#slip-title')).toBeFocused()
  await expect(page.getByTestId('wa-message')).toContainText('1 × 500g bag, Medium roast')

  await dialog.getByRole('button', { name: 'Increase quantity' }).click()
  await dialog.getByRole('radio', { name: 'Dark roast', exact: true }).first().check()
  await dialog.getByLabel('Note for Jada (optional)').fill('Ground for a French press')
  await expect(page.getByTestId('wa-message')).toContainText('2 × 500g bag, Dark roast')
  await expect(page.getByTestId('wa-message')).toContainText('Note: Ground for a French press')
  await expect(page.getByTestId('slip-summary')).toContainText('To be confirmed by Jada')
  await expect(dialog).toContainText('does not open WhatsApp')

  // Background is inert while the slip is open.
  expect(await page.locator('.page').getAttribute('inert')).not.toBeNull()

  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(review).toBeFocused()
  // Edits carried back to the counter.
  await expect(page.locator('#qty')).toHaveValue('2')
  await expect(page.locator('input[name="roast"]:checked')).toHaveValue('dark')

  // Close button also returns focus.
  await review.click()
  await page.getByRole('button', { name: 'Close counter slip' }).click()
  await expect(review).toBeFocused()
})

test('save my usual survives a refresh, restores and can be forgotten', async ({ page }) => {
  await open(page)
  await page.locator('#counter').getByRole('radio', { name: '1kg', exact: true }).first().check()
  await page.getByRole('radio', { name: 'Espresso roast', exact: true }).first().check()
  await page.getByRole('button', { name: 'Increase quantity' }).first().click()
  await page.getByRole('button', { name: 'Save my usual' }).click()
  await expect(page.getByRole('status').first()).toContainText('Saved on this device')

  const stored = await page.evaluate(() => localStorage.getItem('jada-counter:usual'))
  expect(JSON.parse(stored!)).toEqual({ size: '1kg', roast: 'espresso', qty: 2 })

  await page.reload()
  await expectBag(page, '250g')
  await expect(page.getByTestId('usual-line')).toContainText('2 × 1kg, Espresso roast')
  await page.getByRole('button', { name: 'Restore' }).click()
  await expectBag(page, '1kg')
  await expect(page.locator('input[name="roast"]:checked')).toHaveValue('espresso')
  await expect(page.locator('#qty')).toHaveValue('2')

  await page.getByRole('button', { name: 'Forget my usual' }).click()
  await expect(page.getByTestId('usual-line')).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('jada-counter:usual'))).toBeNull()
})

test('30-hamper example renders an editable quote without sending', async ({ page }) => {
  await open(page)
  await page.getByRole('navigation').getByRole('link', { name: 'Gifting' }).click()
  await expect(page.locator('#gifting')).toBeInViewport()
  await expect(page.getByTestId('hamper-image')).toBeVisible()

  // Single gift path first.
  await expect(page.getByTestId('single-summary')).toContainText('one hamper')

  await page.getByRole('button', { name: /Gift a team or clients/ }).click()
  await page.getByRole('button', { name: 'Try a 30-hamper example' }).click()
  const quote = page.getByTestId('quote-text')
  await expect(quote).toHaveValue(/Number of hampers: 30/)
  await expect(quote).toHaveValue(/Occasion: Year-end thank you/)
  await expect(quote).not.toHaveValue(/Not set/)
  await expect(page.getByRole('radio', { name: '30' })).toBeChecked()

  await quote.fill('Edited by Jada: 30 hampers, 250g each')
  await expect(quote).toHaveValue('Edited by Jada: 30 hampers, 250g each')
  // Changing the form regenerates the draft.
  await page.getByRole('radio', { name: '50', exact: true }).check()
  await expect(quote).toHaveValue(/Number of hampers: 50/)
})

test('business summary changes per use case and links to gifting', async ({ page }) => {
  await open(page)
  const summary = page.getByTestId('business-summary')
  await expect(summary).toContainText('Recurring office supply')
  await page.locator('#business').getByRole('radio', { name: 'Café or restaurant', exact: true }).first().check()
  await expect(summary).toContainText('Wholesale for a café or restaurant')
  await page.locator('#business').getByRole('radio', { name: '10 to 30 kg a month', exact: true }).first().check()
  await page.locator('#business').getByRole('radio', { name: 'Outside Uganda', exact: true }).first().check()
  await expect(summary).toContainText('10 to 30 kg a month')
  await expect(summary).toContainText('Is export to this destination possible')

  await page.getByRole('link', { name: 'Go to team and client gifting' }).click()
  await expect(page.getByRole('button', { name: /Gift a team or clients/ })).toHaveAttribute('aria-pressed', 'true')
})

test('Coffee Sessions sample issue opens and closes', async ({ page }) => {
  await open(page)
  const btn = page.getByRole('button', { name: 'Read the sample issue' })
  await btn.scrollIntoViewIfNeeded()
  await expect(page.getByText('Proposed first issue')).toBeVisible()
  await btn.click()
  const body = page.locator('#issue-body')
  await expect(body).toBeVisible()
  await expect(body.locator('li')).toHaveCount(5)
  await expect(page.getByRole('button', { name: 'Close the sample issue' })).toHaveAttribute('aria-expanded', 'true')
  // The signup is a preview with no inputs.
  await expect(page.locator('#sessions input')).toHaveCount(0)
  await page.getByRole('button', { name: 'Close the sample issue' }).click()
  await expect(body).toHaveCount(0)
})

test('keyboard only: choose a size, open the slip, trap focus, close and return', async ({ page }) => {
  await open(page)
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to the coffee counter' })).toBeFocused()

  await page.locator('input[name="size"]').first().focus()
  await page.keyboard.press('ArrowRight')
  await expectBag(page, '500g')

  const review = page.getByRole('button', { name: 'Review order' })
  await review.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  // Tab many times: focus never leaves the dialog.
  for (let i = 0; i < 25; i++) {
    await page.keyboard.press('Tab')
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true)
  }
  await page.keyboard.press('Shift+Tab')
  expect(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true)
  await page.keyboard.press('Escape')
  await expect(review).toBeFocused()
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })
  test('slip and bag change appear without animation', async ({ page }) => {
    await open(page)
    await page.getByRole('button', { name: 'Review order' }).click()
    const dialog = page.getByRole('dialog')
    const x = await dialog.evaluate((el) => el.getBoundingClientRect().x)
    const vw = page.viewportSize()!.width
    expect(Math.round(x)).toBe(Math.max(0, vw - Math.min(460, vw)))
    expect(await dialog.evaluate((el) => el.getAnimations().length)).toBe(0)
    await page.keyboard.press('Escape')
    await page.locator('#counter').getByRole('radio', { name: '1kg', exact: true }).first().check()
    expect(await page.locator('.bag').count()).toBe(1)
  })
})
