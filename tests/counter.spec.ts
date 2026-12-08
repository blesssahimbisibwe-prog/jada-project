import { test, expect, type Page } from '@playwright/test'

const BASE = process.env.BASE_PATH ?? '/jada-project/'

/** During the bag change both bags exist briefly; wait for the swap to settle. */
async function expectBag(page: Page, weight: string) {
  await expect(page.getByTestId('bag-weight')).toHaveCount(1)
  await expect(page.getByTestId('bag-weight')).toHaveText(weight)
}

async function expectStrip(page: Page, roast: 'medium' | 'dark') {
  await expect(page.getByTestId('roast-strip')).toHaveCount(1)
  await expect(page.getByTestId('roast-strip')).toHaveAttribute('data-roast', roast)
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

/** Use the section navigation: inline on desktop, behind the Menu button on phones. */
async function goTo(page: Page, name: string) {
  const menu = page.getByRole('button', { name: 'Menu' })
  if (await menu.isVisible()) await menu.click()
  await page.getByRole('navigation').getByRole('link', { name }).click()
}

const radio = (scope: Page | ReturnType<Page['locator']>, name: string) =>
  scope.getByRole('radio', { name, exact: true }).first()

test('roof to footer: shop first, everything collapsed, assets under the subpath, no overflow', async ({ page }) => {
  const { external, errors } = await open(page)
  const vp = page.viewportSize()!

  // First screen. Phones: headline, cropped pack and one red button. Desktop: the counter itself.
  await page.locator('.rise').evaluate((el) => Promise.all(el.getAnimations().map((x) => x.finished)))
  const mobile = vp.width <= 760
  const firstScreen = mobile
    ? [page.locator('#campaign-title'), page.locator('.campaign .pack'), page.getByRole('button', { name: 'Shop the 500g bag' })]
    : [page.getByTestId('bag-image'), radio(page.locator('#counter'), '500g'), page.getByRole('button', { name: 'Review order' })]
  for (const el of firstScreen) {
    await expect(el).toBeVisible()
    const box = (await el.boundingBox())!
    expect(box.y, 'below the header').toBeGreaterThanOrEqual(mobile ? 56 : 60)
    // The pack is deliberately cropped by its colour block; everything else sits fully in view.
    if (el === firstScreen[1] && mobile) expect(box.y).toBeLessThan(vp.height)
    else expect(box.y + box.height, 'fully above the fold').toBeLessThanOrEqual(vp.height)
  }
  if (mobile) {
    // Only one red button on the first screen, and no bean strip, quantity or giant marking in view.
    const redInView = await page.evaluate(() =>
      [...document.querySelectorAll('.btn.primary')].filter((b) => {
        const r = b.getBoundingClientRect()
        return r.height > 0 && r.top < window.innerHeight
      }).length,
    )
    expect(redInView).toBe(1)
    for (const sel of ['.strip', '#qty', '.marking']) {
      const inView = await page.evaluate((q) => {
        const el = document.querySelector(q)
        if (!el) return false
        const r = el.getBoundingClientRect()
        return r.height > 0 && r.top < window.innerHeight
      }, sel)
      expect(inView, sel).toBe(false)
    }
    expect(await page.locator('#campaign-title').evaluate((el) => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(40)
  }
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Good coffee\.\s*Grown\s*here\./)
  await expect(page.getByText('Independent redesign concept').first()).toBeVisible()

  // Inactive forms and summaries stay collapsed.
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByTestId('single-panel')).toHaveCount(0)
  await expect(page.getByTestId('team-panel')).toHaveCount(0)
  await expect(page.getByTestId('single-summary')).toHaveCount(0)
  await expect(page.getByTestId('quote-text')).toHaveCount(0)
  await expect(page.locator('#business fieldset')).toHaveCount(0)
  await expect(page.getByTestId('business-summary')).toHaveCount(0)
  await expect(page.locator('#issue-body')).toHaveCount(0)
  await expect(page.locator('#sessions input, #sessions form')).toHaveCount(0)

  // Every in-page link points at an element; the only external links are the photo credit.
  const hrefs = await page.locator('a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))
  for (const h of new Set(hrefs)) expect(await page.locator(h).count(), h).toBe(1)
  const outbound = await page.locator('a:not([href^="#"])').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href))
  for (const h of outbound) expect(h).toMatch(/^https:\/\/(commons\.wikimedia\.org|creativecommons\.org)\//)

  // Each stop starts with a headline, an image and one action.
  for (const [id, action] of [['#gifting', 'Plan a gift'], ['#business', 'Start an enquiry'], ['#sessions', 'Read the sample issue']]) {
    const stop = page.locator(id)
    await stop.scrollIntoViewIfNeeded()
    await expect(stop.getByRole('heading', { level: 2 })).toBeVisible()
    await expect(stop.locator('img')).toHaveCount(1)
    await expect(stop.getByRole('button')).toHaveCount(1)
    await expect(stop.getByRole('button', { name: action })).toBeVisible()
  }
  await page.locator('#sourcing').scrollIntoViewIfNeeded()
  await expect(page.locator('#sourcing')).toContainText('Jada Coffee buys directly from Ugandan farmers.')
  const footer = page.locator('footer')
  await footer.scrollIntoViewIfNeeded()
  await expect(footer).toContainText('Independent redesign concept. No orders or enquiries are sent.')

  // Images resolve under the deployment subpath and load.
  const imgs = await page.locator('img').evaluateAll((els) =>
    (els as HTMLImageElement[]).map((i) => ({ src: i.currentSrc || i.src, w: i.naturalWidth })),
  )
  expect(imgs.length).toBeGreaterThanOrEqual(5)
  for (const i of imgs) {
    expect(new URL(i.src).pathname.startsWith(BASE), i.src).toBe(true)
    expect(i.w, i.src).toBeGreaterThan(0)
  }
  const favicon = await page.locator('link[rel="icon"]').getAttribute('href')
  expect(favicon?.startsWith(BASE)).toBe(true)
  expect((await page.request.get(new URL(favicon!, page.url()).href)).status()).toBe(200)

  // Full width with no horizontal overflow; comfortable side padding.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  const h1 = (await page.getByRole('heading', { level: 1 }).boundingBox())!
  expect(h1.x).toBeGreaterThanOrEqual(16)
  // Body text stays readable.
  const smallest = await page.evaluate(() =>
    Math.min(...[...document.querySelectorAll('main p, main label span, main button, main legend')]
      .filter((el) => (el as HTMLElement).offsetParent && (el.textContent ?? '').trim())
      .map((el) => parseFloat(getComputedStyle(el).fontSize))),
  )
  expect(smallest).toBeGreaterThanOrEqual(11)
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

test('entrance: bag rises from behind the shelf once; headline and controls are there at once', async ({ page }) => {
  await open(page)
  const anim = await page.locator('.rise').evaluate((el) => {
    const a = el.getAnimations()[0]
    return a ? { name: (a as CSSAnimation).animationName, duration: a.effect?.getTiming().duration } : null
  })
  // The animation may already have finished; if present it is the 300 ms rise.
  if (anim) {
    expect(anim.name).toMatch(/rise$/)
    expect(anim.duration).toBe(300)
  }
  expect(await page.locator('.controls').evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
  await expect(page.getByRole('button', { name: 'Review order' })).toBeVisible()

  // Section links do not replay the entrance.
  await goTo(page, 'Gifting')
  await goTo(page, 'Shop')
  await page.waitForTimeout(350)
  expect(await page.locator('.rise').evaluate((el) => el.getAnimations().filter((a) => a.playState === 'running').length)).toBe(0)
})

test('roast only for the listed 500g bag; strip crossfades without moving controls', async ({ page }) => {
  await open(page)
  const counter = page.locator('#counter')
  // 250g has no listed roast, so no roast options are shown at all.
  await expect(counter.locator('input[name="roast"]')).toHaveCount(0)
  await expect(page.getByRole('radio', { name: 'Light' })).toHaveCount(0)

  await radio(counter, '500g').check()
  await expectBag(page, '500g')
  await expect(page.locator('.marking')).toHaveCount(1)
  await expect(page.locator('.marking')).toHaveText('500g')
  await expect(radio(counter, 'Medium')).toBeEnabled()

  await expect(page.locator('.roast-group')).toHaveCount(1)
  await page.locator('.roast-group').evaluate((el) => Promise.all(el.getAnimations().map((x) => x.finished)))
  const review = page.getByRole('button', { name: 'Review order' })
  const before = await review.boundingBox()
  const stripBox = await page.locator('.strip-frame').boundingBox()

  await radio(counter, 'Dark').check()
  // Selection updates immediately, before the crossfade completes.
  await expect(radio(counter, 'Dark')).toBeChecked()
  expect(await review.boundingBox()).toEqual(before)
  expect(await page.locator('.strip-frame').boundingBox()).toEqual(stripBox)
  await expectStrip(page, 'dark')
  expect(await review.boundingBox()).toEqual(before)

  await radio(counter, 'Medium').check()
  await expectStrip(page, 'medium')

  const h500 = (await page.getByTestId('bag-image').boundingBox())!.height
  await radio(counter, '1kg').check()
  await expectBag(page, '1kg')
  // Bags are drawn to scale: 1kg is taller than 500g.
  const h1kg = (await page.getByTestId('bag-image').boundingBox())!.height
  expect(h1kg).toBeGreaterThan(h500)
  await expect(counter.locator('input[name="roast"]')).toHaveCount(0)
})

test('review and edit the counter slip; focus returns when it closes', async ({ page }) => {
  await open(page)
  await radio(page.locator('#counter'), '500g').check()
  await radio(page.locator('#counter'), 'Dark').check()
  const review = page.getByRole('button', { name: 'Review order' })
  await review.click()

  const dialog = page.getByRole('dialog', { name: 'Review your order' })
  await expect(dialog).toBeVisible()
  await expect(page.locator('#slip-title')).toBeFocused()
  await expect(page.getByTestId('preview-notice')).toHaveText('Preview only. No order is sent.')
  await expect(page.getByTestId('wa-message')).toContainText('1 × 500g bag, dark roast')

  await dialog.getByRole('button', { name: 'Increase quantity' }).click()
  await radio(dialog, 'Medium').check()
  await dialog.getByLabel('Note for Jada (optional)').fill('Ground for a French press')
  await expect(page.getByTestId('wa-message')).toContainText('2 × 500g bag, medium roast')
  await expect(page.getByTestId('wa-message')).toContainText('Note: Ground for a French press')

  // A size with no listed roast asks Jada instead of inventing one.
  await radio(dialog, '1kg').check()
  await expect(page.getByTestId('wa-message')).toContainText('2 × 1kg bag\n')
  await expect(page.getByTestId('slip-summary')).toContainText('Ask Jada')
  await radio(dialog, '500g').check()

  expect(await page.locator('.page').getAttribute('inert')).not.toBeNull()

  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(review).toBeFocused()
  await expect(page.locator('#qty')).toHaveValue('2')
  await expect(page.locator('input[name="roast"]:checked')).toHaveValue('medium')
  await expectStrip(page, 'medium')

  await review.click()
  await page.getByRole('button', { name: 'Close counter slip' }).click()
  await expect(review).toBeFocused()
})

test('save my usual survives a refresh, restores and can be forgotten', async ({ page }) => {
  await open(page)
  const counter = page.locator('#counter')
  await radio(counter, '500g').check()
  await radio(counter, 'Dark').check()
  await page.getByRole('button', { name: 'Increase quantity' }).first().click()
  await page.getByRole('button', { name: 'Save my usual' }).click()
  await expect(counter.getByRole('status')).toContainText('Saved on this device')

  const stored = await page.evaluate(() => localStorage.getItem('jada-counter:usual'))
  expect(JSON.parse(stored!)).toEqual({ size: '500g', roast: 'dark', qty: 2 })

  await page.reload()
  await expectBag(page, '250g')
  await expect(page.getByTestId('usual-line')).toContainText('2 × 500g, Dark')
  await page.getByRole('button', { name: 'Restore' }).click()
  await expectBag(page, '500g')
  await expect(page.locator('input[name="roast"]:checked')).toHaveValue('dark')
  await expectStrip(page, 'dark')
  await expect(page.locator('#qty')).toHaveValue('2')

  await page.getByRole('button', { name: 'Forget' }).click()
  await expect(page.getByTestId('usual-line')).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('jada-counter:usual'))).toBeNull()
})

test('gift for one: only its fields show, summary after review', async ({ page }) => {
  await open(page)
  await goTo(page, 'Gifting')
  const gifting = page.locator('#gifting')
  await expect(gifting.getByText('For one person or a whole team.')).toBeVisible()
  await expect(gifting.getByText('Illustrative hamper')).toBeVisible()
  await gifting.getByRole('button', { name: 'Plan a gift' }).click()
  await expect(page.getByRole('button', { name: 'Send a gift' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('team-panel')).toHaveCount(0)
  await expect(page.getByTestId('single-summary')).toHaveCount(0)

  await radio(gifting, 'Birthday').check()
  await radio(gifting, '1kg').check()
  await gifting.getByLabel('Note to include (optional)').fill('Happy birthday')
  await gifting.getByRole('button', { name: 'Review gift enquiry' }).click()
  const summary = page.getByTestId('single-summary')
  await expect(summary).toContainText('Occasion: Birthday')
  await expect(summary).toContainText('one hamper with a 1kg bag')
  await expect(summary).toContainText('Note request: Happy birthday')
  await expect(gifting).toContainText('Draft only. Nothing is sent.')
})

test('gift a team: 30-hamper example renders an editable enquiry', async ({ page }) => {
  await open(page)
  await goTo(page, 'Gifting')
  await page.getByRole('button', { name: 'Plan a gift' }).click()
  await page.getByRole('button', { name: 'Gift a team' }).click()
  await expect(page.getByTestId('single-panel')).toHaveCount(0)
  await expect(page.getByTestId('quote-text')).toHaveCount(0)

  // Manual path: fill fields, then review.
  const team = page.getByTestId('team-panel')
  await radio(team, 'Client appreciation').check()
  await radio(team, '50').check()
  await team.getByLabel('Date needed').fill('2027-03-01')
  await team.getByRole('button', { name: 'Review gift enquiry' }).click()
  const quote = page.getByTestId('quote-text')
  await expect(quote).toHaveValue(/Number of hampers: 50/)
  await expect(quote).toHaveValue(/Date needed: 1 March 2027/)

  // One-click example.
  await team.getByRole('button', { name: 'Try a 30-hamper example' }).click()
  await expect(quote).toHaveValue(/Number of hampers: 30/)
  await expect(quote).toHaveValue(/Occasion: Year-end thank you/)
  await expect(quote).not.toHaveValue(/Not set/)
  await expect(radio(team, '30')).toBeChecked()

  await quote.fill('Edited: 30 hampers, 250g each')
  await expect(quote).toHaveValue('Edited: 30 hampers, 250g each')
  await radio(team, '100').check()
  await expect(quote).toHaveValue(/Number of hampers: 100/)
})

test('business: three groups, summary only after review, differs per use', async ({ page }) => {
  await open(page)
  const biz = page.locator('#business')
  await expect(biz.getByRole('heading', { level: 2 })).toHaveText('Coffee for your business.')
  await expect(biz.locator('fieldset')).toHaveCount(0)
  await biz.getByRole('button', { name: 'Start an enquiry' }).click()
  await expect(biz.locator('fieldset')).toHaveCount(3)
  await expect(page.getByTestId('business-summary')).toHaveCount(0)

  await biz.getByRole('button', { name: 'Review enquiry' }).click()
  const summary = page.getByTestId('business-summary')
  await expect(summary).toContainText('Recurring office supply')
  await radio(biz, 'Café or restaurant').check()
  await expect(summary).toContainText('Wholesale for a café or restaurant')
  await radio(biz, '10 to 30 kg a month').check()
  await radio(biz, 'Outside Uganda').check()
  await expect(summary).toContainText('10 to 30 kg a month')
  await expect(summary).toContainText('Is export to this destination possible')
  await radio(biz, 'Bulk or export').check()
  await expect(summary).toContainText('roasted, ground or green beans')
  await expect(summary).toContainText('Draft only. Nothing is sent.')
})

test('Coffee Sessions sample issue opens and closes', async ({ page }) => {
  await open(page)
  const sessions = page.locator('#sessions')
  await expect(sessions.getByText('Proposed series')).toBeVisible()
  await expect(sessions).toContainText('Conversations about building a business in Uganda.')
  const btn = page.getByRole('button', { name: 'Read the sample issue' })
  await btn.click()
  const body = page.locator('#issue-body')
  await expect(body).toBeVisible()
  await expect(body.locator('li')).toHaveCount(5)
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
  await page.keyboard.press('Tab')
  await expect(page.locator('input[name="roast"]').first()).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('input[name="roast"]:checked')).toHaveValue('dark')

  const review = page.getByRole('button', { name: 'Review order' })
  await review.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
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
  test('entrance, roast strip and slip appear without animation', async ({ page }) => {
    await open(page)
    // Bag is already in place on first paint.
    const rise = await page.locator('.rise').evaluate((el) => getComputedStyle(el).transform)
    expect(rise === 'none' || rise === 'matrix(1, 0, 0, 1, 0, 0)').toBe(true)

    const counter = page.locator('#counter')
    await radio(counter, '500g').check()
    await radio(counter, 'Dark').check()
    expect(await page.locator('[data-testid="roast-strip"]').count()).toBe(1)
    await expectStrip(page, 'dark')

    await page.getByRole('button', { name: 'Review order' }).click()
    const dialog = page.getByRole('dialog')
    const x = await dialog.evaluate((el) => el.getBoundingClientRect().x)
    const vw = page.viewportSize()!.width
    expect(Math.round(x)).toBe(Math.max(0, vw - Math.min(460, vw)))
    expect(await dialog.evaluate((el) => el.getAnimations().length)).toBe(0)
  })
})

test.describe('phones', () => {
  test.skip(({ viewport }) => (viewport?.width ?? 1440) > 760, 'phone layout only')

  test('Shop the 500g bag lands on the configurator with Medium and Dark ready', async ({ page }) => {
    await open(page)
    await page.getByRole('button', { name: 'Shop the 500g bag' }).click()
    await expectBag(page, '500g')
    await expect(page.locator('#counter input[name="size"][value="500g"]')).toBeChecked()
    await expect(page.locator('#counter input[name="size"][value="500g"]')).toBeFocused()
    await page.waitForTimeout(800)
    const vp = page.viewportSize()!
    const header = (await page.locator('.site-header').boundingBox())!
    for (const el of [radio(page.locator('#counter'), 'Medium'), radio(page.locator('#counter'), 'Dark')]) {
      const box = (await el.locator('..').boundingBox())!
      expect(box.y, 'not under the header').toBeGreaterThanOrEqual(header.y + header.height)
      expect(box.y + box.height, 'in view').toBeLessThanOrEqual(vp.height)
    }
    // 500g Dark demo through to the slip.
    await radio(page.locator('#counter'), 'Dark').check()
    await expectStrip(page, 'dark')
    await page.getByRole('button', { name: 'Review order' }).click()
    await expect(page.getByTestId('wa-message')).toContainText('1 × 500g bag, dark roast')
    await expect(page.getByTestId('preview-notice')).toHaveText('Preview only. No order is sent.')
  })

  test('Menu opens, jumps to a stop without hiding it, and closes', async ({ page }) => {
    await open(page)
    const menu = page.getByRole('button', { name: 'Menu' })
    await expect(page.getByRole('navigation')).toBeHidden()
    await menu.click()
    await expect(page.getByRole('button', { name: 'Close' })).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await menu.click()
    await page.getByRole('navigation').getByRole('link', { name: 'Business' }).click()
    await expect(page.getByRole('navigation')).toBeHidden()
    await page.waitForTimeout(800)
    const header = (await page.locator('.site-header').boundingBox())!
    const heading = (await page.locator('#business-title').boundingBox())!
    expect(heading.y).toBeGreaterThanOrEqual(header.y + header.height)
  })
})
