import { test, expect } from '@playwright/test'

// The daily-question signup on the static guides is a plain form (those pages
// ship no JavaScript); the Results signup is the app's form. The test Worker has
// no mail transport, which is the case the guide form must still answer honestly.

test.describe('guide signup without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('posts the form and lands on the message the Worker chose', async ({ page }) => {
    await page.goto('/comptia-security-plus-practice-test')
    await expect(page.getByTestId('guide-newsletter-form')).toBeVisible()
    await expect(page.getByTestId('guide-newsletter-sent')).toBeHidden()
    await expect(page.getByTestId('guide-newsletter-error')).toBeHidden()
    await page.getByLabel('Email address').fill('reader@example.com')
    await page.getByTestId('guide-newsletter-form').getByRole('button', { name: 'Subscribe' }).click()
    await expect(page).toHaveURL(/\/comptia-security-plus-practice-test#newsletter-error$/)
    await expect(page.getByTestId('guide-newsletter-error')).toBeVisible()
    await expect(page.getByTestId('guide-newsletter-sent')).toBeHidden()
  })

  test('shows the confirmation message when the redirect points at it', async ({ page }) => {
    await page.goto('/cisco-ccna-practice-test#newsletter-sent')
    await expect(page.getByTestId('guide-newsletter-sent')).toBeVisible()
    await expect(page.getByTestId('guide-newsletter-error')).toBeHidden()
  })

  for (const width of [320, 390]) {
    test(`fits a ${width}px screen, bot trap included`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/network-plus-practice-test#newsletter-error')
      await expect(page.getByTestId('guide-newsletter-error')).toBeVisible()
      const box = (await page.getByLabel('Email address').boundingBox())!
      expect(box.x).toBeGreaterThanOrEqual(0)
      expect(box.x + box.width).toBeLessThanOrEqual(width)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
    })
  }
})

test('results screen offers the signup when the deploy can send mail, and names its placement', async ({ page, context }) => {
  await context.route('**/*', route => ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname)
    ? route.continue() : route.abort())
  await page.route('**/api/config', route => route.fulfill({ json: { emailAuth: false, newsletter: true } }))
  let body: unknown
  await page.route('**/api/newsletter/subscribe', async route => {
    body = route.request().postDataJSON()
    await route.fulfill({ json: { ok: true } })
  })
  await page.goto('/exam/220-1201')
  await page.getByTestId('mode-drill').click()
  await page.getByTestId('start-drill').click()
  for (let n = 0; n < 40; n++) {
    await page.getByTestId('option').first().click()
    const finish = page.getByTestId('finish')
    if (await finish.count()) { await finish.click(); break }
    await page.getByTestId('next').click()
  }
  await expect(page.getByTestId('score-hero')).toBeVisible()
  const form = page.getByTestId('newsletter-form')
  await expect(form).toHaveAttribute('data-source', 'results')
  await expect(form).toContainText('Questions rotate across CompTIA, Cisco, AWS, and Microsoft exams.')
  await form.getByRole('textbox').fill('reader@example.com')
  await form.getByRole('button', { name: 'Subscribe' }).click()
  await expect(page.getByTestId('newsletter-sent')).toBeVisible()
  expect(body).toEqual({ email: 'reader@example.com', source: 'results' })
})
