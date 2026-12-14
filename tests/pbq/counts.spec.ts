import { test, expect, type Page } from '@playwright/test'
import { GUIDE_PATHS } from '../../src/data/routes'

// Partner links open in a new tab; nothing may leave the machine.
test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname)
    ? route.continue() : route.abort())
})

/** Every /api/count request the page makes, as "event key status", answered by the real local Worker. */
function counted(page: Page) {
  const seen: string[] = []
  page.on('requestfinished', async request => {
    if (new URL(request.url()).pathname !== '/api/count') return
    const { event, key } = request.postDataJSON() as { event: string; key: string }
    const cookie = await request.headerValue('cookie')
    seen.push(`${event} ${key} ${(await request.response())?.status()}${cookie ? ' with-cookie' : ''}`)
  })
  return seen
}

test('an exam counts its start and finish, and the results partner link counts as results', async ({ page, context }) => {
  const seen = counted(page)
  await page.goto('/exam/sy0-701')
  await page.getByTestId('mode-exam').click()
  await expect(page.getByTestId('qcard')).toBeVisible()
  await expect.poll(() => seen).toEqual(['quiz_start sy0-701:exam 204'])
  await page.getByRole('button', { name: 'End exam & score', exact: true }).click()
  await page.getByTestId('confirm-end').click()
  await expect(page.getByTestId('score-hero')).toBeVisible()
  await expect.poll(() => seen).toEqual(['quiz_start sy0-701:exam 204', 'quiz_finish sy0-701:exam 204'])

  const popup = context.waitForEvent('page')
  await page.getByTestId('study-guide-link').click()
  await (await popup).close()
  await expect.poll(() => seen).toContain('partner_click measureup:results 204')
  expect(seen).toHaveLength(3)
})

test('assistant opens count by where they started, and closing counts nothing', async ({ page }) => {
  const seen = counted(page)
  await page.goto('/')
  const launcher = page.getByTestId('assistant-launcher')
  await launcher.click()
  await expect(page.getByTestId('assistant-panel')).toBeVisible()
  await launcher.click()
  await expect(page.getByTestId('assistant-panel')).toBeHidden()
  await launcher.click()
  await expect(page.getByTestId('assistant-panel')).toBeVisible()
  await expect.poll(() => seen).toEqual(['assistant_open launcher 204', 'assistant_open launcher 204'])

  // "Ask about this question" on exam results.
  await page.route('**/api/chat', route => route.fulfill({ status: 200, contentType: 'text/event-stream; charset=utf-8', body: 'data: "OK"\n\n' }))
  await page.keyboard.press('Escape')
  await page.goto('/exam/220-1201')
  await page.getByTestId('mode-exam').click()
  await page.getByRole('button', { name: 'End exam & score', exact: true }).click()
  await page.getByTestId('confirm-end').click()
  await page.getByTestId('ask-assistant').first().click()
  await expect(page.getByTestId('assistant-panel')).toBeVisible()
  await expect.poll(() => seen).toContain('assistant_open question 204')
})

test('a partner link on a static guide counts as guide, and other links count nothing', async ({ page, context }) => {
  const seen = counted(page)
  await page.goto(GUIDE_PATHS.secplus)
  const resources = page.getByTestId('guide-resources')
  await expect(resources).toHaveAttribute('data-partner-surface', 'guide')
  const popup = context.waitForEvent('page')
  await resources.getByRole('link').first().click()
  await (await popup).close()
  await expect.poll(() => seen).toEqual(['partner_click measureup:guide 204'])

  await page.getByTestId('guide-cta').first().click()
  await page.waitForLoadState('networkidle')
  expect(seen).toEqual(['partner_click measureup:guide 204'])
})

test.describe('first-visit hint', () => {
  test.use({ storageState: { cookies: [], origins: [] } })

  test('opening the assistant from the hint counts as hint', async ({ page }) => {
    const seen = counted(page)
    await page.goto('/')
    await page.getByTestId('assistant-hint-open').click({ timeout: 10_000 })
    await expect(page.getByTestId('assistant-panel')).toBeVisible()
    await expect.poll(() => seen).toEqual(['assistant_open hint 204'])
  })
})
