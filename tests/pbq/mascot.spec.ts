import { test, expect } from '@playwright/test'
import { GUIDE_PATHS } from '../../src/data/routes'

test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname)
    ? route.continue() : route.abort())
})

const hopping = (page: import('@playwright/test').Page) =>
  page.locator('header [data-testid="mascot"] svg.mascot-hop')

test('homepage mascot sits beside the logo and hops when the logo is clicked', async ({ page }) => {
  await page.goto('/')
  const mascot = page.locator('header [data-testid="brand"] [data-testid="mascot"]')
  await expect(mascot).toHaveCount(1)
  await expect(mascot).toHaveAttribute('aria-hidden', 'true')
  await expect(page.getByTestId('brand')).toHaveAttribute('aria-label', 'cert900, back to top')
  await expect(hopping(page)).toHaveCount(0)
  await page.getByTestId('brand').click()
  await expect(hopping(page)).toHaveCount(1)
  const first = await page.locator('header [data-testid="mascot"] svg').getAttribute('data-hop')
  await page.getByTestId('brand').click()
  await expect(page.locator('header [data-testid="mascot"] svg')).not.toHaveAttribute('data-hop', first!)
})

test('clicking the logo in the app hops the homepage mascot on arrival', async ({ page }) => {
  await page.goto('/exam/n10-009')
  await expect(page.locator('header [data-testid="mascot"]')).toHaveCount(1)
  await page.getByTestId('brand').click()
  await expect(page).toHaveURL(/\/$/)
  await expect(hopping(page)).toHaveCount(1)
})

test('a click that lands on the mascot itself still runs the logo action', async ({ page }) => {
  await page.goto('/exam/n10-009')
  await page.locator('header [data-testid="mascot"]').click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Free practice exams and study guides for IT certifications.')
  await expect(hopping(page)).toHaveCount(1)
  await page.evaluate(() => window.scrollTo(0, 1200))
  await page.locator('header [data-testid="mascot"]').click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})

test('clicking the logo on a static guide hops the homepage mascot on arrival', async ({ page }) => {
  await page.goto(GUIDE_PATHS.nplus)
  await expect(page.locator('header [data-testid="mascot"]')).toHaveCount(1)
  await page.getByTestId('brand').click()
  await expect(page).toHaveURL(/\/$/)
  await expect(hopping(page)).toHaveCount(1)
  // The flag is one-shot: a reload does not hop again.
  await page.reload()
  await expect(page.locator('header [data-testid="mascot"]')).toHaveCount(1)
  await expect(hopping(page)).toHaveCount(0)
})

test('hero icon field is decorative and does not widen the page', async ({ page }) => {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const icons = page.locator('main section .hero-icon-drift')
    expect(await icons.count()).toBeGreaterThanOrEqual(18)
    await expect(page.locator('main section > [aria-hidden="true"].pointer-events-none')).toHaveCount(1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
  }
})

test('reduced motion keeps the mascot and icons still', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  await context.route('**/*', route => ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname)
    ? route.continue() : route.abort())
  const page = await context.newPage()
  await page.goto('/')
  await page.getByTestId('brand').click()
  await expect(hopping(page)).toHaveCount(1)
  const names = await page.evaluate(() => [
    getComputedStyle(document.querySelector('.mascot-hop .mascot-body')!).animationName,
    getComputedStyle(document.querySelector('.mascot-eyes')!).animationName,
    getComputedStyle(document.querySelector('.hero-icon-drift')!).animationName,
  ])
  expect(names).toEqual(['none', 'none', 'none'])
  await context.close()
})
