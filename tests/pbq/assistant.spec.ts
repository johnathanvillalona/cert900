import { test, expect, type Page } from '@playwright/test'
import { GUIDE_PATHS } from '../../src/data/routes'
import { openLab } from './helpers'

test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname)
    ? route.continue() : route.abort())
})

const launcher = (page: Page) => page.getByTestId('assistant-launcher')
const panel = (page: Page) => page.getByTestId('assistant-panel')
const hint = (page: Page) => page.getByTestId('assistant-hint')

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

test('a missed exam question opens the assistant with that question, and focus comes back', async ({ page }) => {
  const bodies = await mockChat(page, 'An **access control vestibule** stops tailgating.')
  await page.goto('/exam/220-1201')
  await page.getByTestId('mode-exam').click()
  await expect(page.getByTestId('qcard')).toBeVisible()
  await page.getByRole('button', { name: 'End exam & score', exact: true }).click()
  await page.getByTestId('confirm-end').click()
  await expect(page.getByTestId('score-hero')).toBeVisible()

  // Every unanswered multiple-choice item is a miss with its own ask button.
  const ask = page.getByTestId('ask-assistant').first()
  await expect(ask).toHaveText('Ask about this question')
  const card = ask.locator('xpath=ancestor::div[contains(concat(" ", normalize-space(@class), " "), " p-4 ")][1]')
  const stem = (await card.locator('p').first().innerText()).replace(/\s+/g, ' ').trim()
  await ask.click()
  await expect(panel(page)).toBeVisible()
  await expect(page.getByTestId('assistant-msg-assistant').last()).toContainText('access control vestibule')
  const sent = bodies[0] as { messages: { role: string; content: string }[]; examId: string }
  expect(sent.examId).toBe('220-1201')
  expect(sent.messages).toHaveLength(1)
  const msg = sent.messages[0].content
  expect(msg.startsWith('I missed this CompTIA A+ Core 1 (220-1201) practice question.\n')).toBe(true)
  expect(msg).toContain(`Question: ${stem.slice(0, 40)}`)
  expect(msg).toContain("My answer: none (I didn't answer it)")
  expect(msg).toMatch(/\nCorrect answer: \S/)
  expect(msg.length).toBeLessThanOrEqual(800)
  await expect(page.getByTestId('assistant-msg-user')).toHaveText(msg)

  await page.keyboard.press('Escape')
  await expect(panel(page)).toBeHidden()
  await expect(ask).toBeFocused()
})

test.describe('first-visit hint', () => {
  test.use({ storageState: { cookies: [], origins: [] } })

  test('the robot introduces itself once at 320px, without taking focus, and the hint opens the panel', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await page.goto(GUIDE_PATHS.secplus)
    await expect(hint(page)).toHaveText('Have a question about an exam topic? Ask the study assistant.', { timeout: 10_000 })
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true)
    const h = (await hint(page).boundingBox())!
    const l = (await launcher(page).boundingBox())!
    expect(h.x).toBeGreaterThanOrEqual(0)
    expect(h.x + h.width).toBeLessThanOrEqual(320)
    expect(h.y + h.height).toBeLessThanOrEqual(l.y)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)

    await page.getByTestId('assistant-hint-open').click()
    await expect(panel(page)).toBeVisible()
    await expect(hint(page)).toHaveCount(0)
    await page.keyboard.press('Escape')

    await page.reload()
    await page.waitForTimeout(4000)
    await expect(hint(page)).toHaveCount(0)
  })

  test('the hint can be dismissed, and stays away from quizzes and from visitors who found the robot', async ({ page }) => {
    await page.goto('/')
    await expect(hint(page)).toBeVisible({ timeout: 10_000 })
    await page.getByTestId('assistant-hint-close').click()
    await expect(hint(page)).toHaveCount(0)
    expect(await page.evaluate(() => localStorage.getItem('cert900:assistant-hint:v1'))).toBe('1')

    await page.evaluate(() => localStorage.clear())
    await page.goto('/')
    await launcher(page).click()
    await expect(panel(page)).toBeVisible()
    await page.keyboard.press('Escape')
    await page.waitForTimeout(4000)
    await expect(hint(page)).toHaveCount(0)

    await page.evaluate(() => localStorage.clear())
    await openLab(page)
    await page.waitForTimeout(4000)
    await expect(hint(page)).toHaveCount(0)
  })
})
