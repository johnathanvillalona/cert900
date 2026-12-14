import { test, expect, type Page } from '@playwright/test'

// Weekly study plan reminders: the switch on the plan screens (src/components/PlanReminder.tsx).
// The API is mocked here; worker/reminders.test.ts covers the Worker side.

const future = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10)

async function offline(page: Page) {
  await page.context().route('**/*', route => ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname)
    ? route.continue() : route.abort())
}

async function mailOn(page: Page, reminders = true) {
  await page.route('**/api/config', route => route.fulfill({ json: { emailAuth: true, newsletter: true, reminders } }))
}

/** A Better Auth session as /api/auth/get-session returns it, plus the sync endpoint the app calls once signed in. */
async function signIn(page: Page, emailVerified = true) {
  const now = new Date().toISOString()
  await page.route('**/api/auth/get-session', route => route.fulfill({
    json: {
      session: { id: 's1', userId: 'u1', token: 't1', expiresAt: future(7), createdAt: now, updatedAt: now },
      user: { id: 'u1', name: 'Reader', email: 'reader@example.com', emailVerified, image: null, createdAt: now, updatedAt: now },
    },
  }))
  await page.route('**/api/progress', route => route.request().method() === 'GET'
    ? route.fulfill({ json: {} })
    : route.fulfill({ json: { ok: true, updatedAt: Date.now() } }))
}

async function seedPlan(page: Page) {
  const date = future(30)
  await page.addInitScript(d => {
    if (!localStorage.getItem('comptia-trainer-v1')) {
      localStorage.setItem('comptia-trainer-v1', JSON.stringify({ 'sy0-701': { topics: {}, exams: [], seen: {}, examDate: d, planStartedOn: d } }))
    }
  }, date)
}

test('signed-out readers see why there is no switch', async ({ page }) => {
  await offline(page)
  await mailOn(page)
  await page.goto('/exam/sy0-701/plan')
  await expect(page.getByTestId('plan-reminder-signin')).toHaveText('Sign in to get your study plan by email each week.')
  await expect(page.getByTestId('plan-reminder')).toHaveCount(0)
})

test('nothing renders when the deploy cannot send mail', async ({ page }) => {
  await offline(page)
  await mailOn(page, false)
  await signIn(page)
  await page.goto('/exam/sy0-701/plan')
  await expect(page.getByTestId('plan-header')).toBeVisible()
  await expect(page.getByTestId('plan-reminder')).toHaveCount(0)
  await expect(page.getByTestId('plan-reminder-signin')).toHaveCount(0)
})

test('a verified account turns reminders on from an exam plan, which commits that plan', async ({ page }) => {
  await offline(page)
  await mailOn(page)
  await signIn(page)
  const puts: unknown[] = []
  await page.route('**/api/plan-reminders', async route => {
    if (route.request().method() === 'PUT') {
      puts.push(route.request().postDataJSON())
      await route.fulfill({ json: { enabled: true } })
    } else {
      await route.fulfill({ json: { enabled: false, verified: true, available: true } })
    }
  })
  await page.goto('/exam/sy0-701/plan')
  const toggle = page.getByTestId('plan-reminder-switch')
  await expect(toggle).toHaveAttribute('aria-checked', 'false')
  await expect(page.getByTestId('plan-reminder')).toContainText("One email a week with this week's focus and the days left before your exam.")
  await page.getByText('Email me my study plan each week').click()
  await expect(toggle).toHaveAttribute('aria-checked', 'true')
  await expect(page.getByText('Weekly reminders are on. The first one arrives within a day.')).toBeVisible()
  expect(puts).toEqual([{ enabled: true, from: 'plan' }])
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('comptia-trainer-v1') ?? '{}'))
  expect(stored['sy0-701'].planStartedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/)
})

test('a failed save puts the switch back', async ({ page }) => {
  await offline(page)
  await mailOn(page)
  await signIn(page)
  await page.route('**/api/plan-reminders', route => route.request().method() === 'PUT'
    ? route.fulfill({ status: 500, json: { error: 'down' } })
    : route.fulfill({ json: { enabled: true, verified: true, available: true } }))
  await page.goto('/exam/sy0-701/plan')
  const toggle = page.getByTestId('plan-reminder-switch')
  await expect(toggle).toHaveAttribute('aria-checked', 'true')
  await toggle.click()
  await expect(page.getByText('Could not change reminders')).toBeVisible()
  await expect(toggle).toHaveAttribute('aria-checked', 'true')
})

test('an unverified address cannot turn reminders on, and is told why', async ({ page }) => {
  await offline(page)
  await mailOn(page)
  await signIn(page, false)
  await page.route('**/api/plan-reminders', route => route.fulfill({ json: { enabled: false, verified: false, available: true } }))
  await page.goto('/exam/sy0-701/plan')
  await expect(page.getByTestId('plan-reminder-switch')).toBeDisabled()
  await expect(page.getByTestId('plan-reminder')).toContainText('Confirm your email address to turn this on.')
})

test('the plans page offers the same switch and counts its own placement', async ({ page }) => {
  await offline(page)
  await mailOn(page)
  await signIn(page)
  await seedPlan(page)
  let put: unknown
  await page.route('**/api/plan-reminders', async route => {
    if (route.request().method() === 'PUT') put = route.request().postDataJSON()
    await route.fulfill({ json: { enabled: put ? true : false, verified: true, available: true } })
  })
  await page.goto('/plan')
  await expect(page.getByTestId('plans-list')).toBeVisible()
  await page.getByTestId('plan-reminder-switch').click()
  await expect.poll(() => put).toEqual({ enabled: true, from: 'plans' })
})

test('the turn-off link lands on the plans page with a message', async ({ page }) => {
  await offline(page)
  await seedPlan(page)
  await page.goto('/plan?nl=reminders-off')
  await expect(page.getByText('Weekly plan reminders are off.')).toBeVisible()
  await expect(page).toHaveURL(/\/plan$/)
})

for (const width of [320, 390]) {
  test(`the reminder card fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await offline(page)
    await mailOn(page)
    await signIn(page)
    await page.route('**/api/plan-reminders', route => route.fulfill({ json: { enabled: false, verified: true, available: true } }))
    await page.goto('/exam/sy0-701/plan')
    const card = page.getByTestId('plan-reminder')
    await expect(card).toBeVisible()
    const box = await card.boundingBox()
    expect(box!.x + box!.width).toBeLessThanOrEqual(width)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  })
}
