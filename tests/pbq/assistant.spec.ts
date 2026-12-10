import { test, expect, type Page } from '@playwright/test'
import { GUIDE_PATHS } from '../../src/data/routes'
import { openLab } from './helpers'

test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname)
    ? route.continue() : route.abort())
})

const launcher = (page: Page) => page.getByTestId('assistant-launcher')
const panel = (page: Page) => page.getByTestId('assistant-panel')

/** Stand-in for Workers AI: the real harness has no AI binding (it answers 503). */
async function mockChat(page: Page, answer = 'A **VLAN** splits one switch into separate broadcast domains.\n\n- Fewer broadcasts\n- Better security') {
  const bodies: unknown[] = []
  await page.route('**/api/chat', async route => {
    bodies.push(route.request().postDataJSON())
    // Same framing as worker/chat.ts answerEvent, split mid-word like real deltas.
    const body = (answer.match(/[\s\S]{1,7}/g) ?? []).map(t => `data: ${JSON.stringify(t)}\n\n`).join('')
    await route.fulfill({ status: 200, contentType: 'text/event-stream; charset=utf-8', body })
  })
  return bodies
}

test('launcher sits bottom-right on the homepage, a static guide and an exam page', async ({ page }) => {
  for (const path of ['/', GUIDE_PATHS.nplus, '/exam/n10-009']) {
    await page.goto(path)
    await expect(launcher(page), path).toBeVisible()
    await expect(launcher(page)).toHaveAttribute('aria-label', 'Ask the study assistant')
    const box = (await launcher(page).boundingBox())!
    const vp = page.viewportSize()!
    expect(vp.width - (box.x + box.width), path).toBeLessThanOrEqual(24)
    expect(vp.height - (box.y + box.height), path).toBeLessThanOrEqual(24)
    await expect(launcher(page).locator('.mascot-eyes')).toHaveCount(1)
  }
})

test('launcher hides during a quiz and the panel opens, closes and returns focus', async ({ page }) => {
  await openLab(page)
  await expect(launcher(page)).toBeHidden()
  await page.goto('/')
  await launcher(page).click()
  await expect(panel(page)).toBeVisible()
  await expect(panel(page)).toHaveAttribute('role', 'dialog')
  await expect(launcher(page)).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByTestId('assistant-input')).toBeFocused()
  await expect(page.getByTestId('assistant-suggestion')).toHaveCount(3)
  await page.keyboard.press('Escape')
  await expect(panel(page)).toBeHidden()
  await expect(launcher(page)).toBeFocused()
  await expect(launcher(page)).toHaveAttribute('aria-expanded', 'false')
})

test('asking a question streams a formatted answer and keeps the thread across pages', async ({ page }) => {
  const bodies = await mockChat(page)
  await page.goto('/exam/n10-009')
  await launcher(page).click()
  await page.getByTestId('assistant-input').fill('What is a VLAN?')
  await page.keyboard.press('Enter')
  const answer = page.getByTestId('assistant-msg-assistant').last()
  await expect(answer).toContainText('splits one switch')
  await expect(answer.locator('strong')).toHaveText('VLAN')
  await expect(answer.locator('li')).toHaveCount(2)
  expect(bodies[0]).toEqual({ messages: [{ role: 'user', content: 'What is a VLAN?' }], examId: 'n10-009' })

  // The thread lives in sessionStorage, so it follows the visitor to a static guide.
  await page.goto(GUIDE_PATHS.nplus)
  await launcher(page).click()
  await expect(page.getByTestId('assistant-msg-user')).toHaveText('What is a VLAN?')
  await page.getByTestId('assistant-new-chat').click()
  await expect(page.getByTestId('assistant-msg-user')).toHaveCount(0)
})

test('without the AI binding the panel says the assistant is unavailable', async ({ page }) => {
  await page.goto('/')
  await launcher(page).click()
  await page.getByTestId('assistant-suggestion').first().click()
  await expect(page.getByTestId('assistant-error')).toHaveText('The study assistant is unavailable right now. Try again later.')
  await expect(page.getByTestId('assistant-send')).toBeEnabled()
})

test('rate limiting shows a plain message', async ({ page }) => {
  await page.route('**/api/chat', route => route.fulfill({ status: 429, contentType: 'application/json', body: '{"error":"rate limited"}' }))
  await page.goto('/')
  await launcher(page).click()
  await page.getByTestId('assistant-input').fill('Explain DNS')
  await page.getByTestId('assistant-send').click()
  await expect(page.getByTestId('assistant-error')).toContainText('question limit')
})

test('at 320px the panel fits the screen without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await mockChat(page)
  await page.goto('/')
  await launcher(page).click()
  const box = (await panel(page).boundingBox())!
  expect(box.x).toBeGreaterThanOrEqual(0)
  expect(box.x + box.width).toBeLessThanOrEqual(320)
  expect(box.y).toBeGreaterThanOrEqual(0)
  await page.getByTestId('assistant-input').fill('What is a VLAN?')
  await page.keyboard.press('Enter')
  await expect(page.getByTestId('assistant-msg-assistant').last()).toContainText('VLAN')
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
})

test('the corner robot blinks, and stays still under reduced motion', async ({ page }) => {
  const eyes = launcher(page).locator('.mascot-eyes')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  expect(await eyes.evaluate(e => getComputedStyle(e).animationName)).not.toBe('none')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(await eyes.evaluate(e => getComputedStyle(e).animationName)).toBe('none')
})
