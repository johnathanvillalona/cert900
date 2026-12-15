import { test, expect } from '@playwright/test'
import { EXAM_META } from '../../src/data/meta'
import { DOMAIN_PAGES } from '../../src/data/domain-pages'
import { DOMAIN_PBQS, DOMAIN_SAMPLES } from '../../src/data/domain-samples'
import { DOMAIN_PATHS, GUIDE_PATHS, STUDY_PATHS, parseDomainPath } from '../../src/data/routes'

const local = (url: string) => ['127.0.0.1', 'localhost'].includes(new URL(url).hostname)

test.beforeEach(async ({ context }) => {
  await context.route('**/*', r => local(r.request().url()) ? r.continue() : r.abort())
})

test('each domain page is a complete, self-canonical static document', async ({ page, request }) => {
  expect(DOMAIN_PATHS.length).toBeGreaterThan(0)
  const sitemap = await (await request.get('/sitemap.xml')).text()
  for (const path of DOMAIN_PATHS) {
    const { examId, domain } = parseDomainPath(path)!
    const content = DOMAIN_PAGES[examId][domain]
    const exam = EXAM_META[examId]
    const response = await page.goto(path)
    expect(response!.status(), path).toBe(200)
    expect(response!.headers()['x-robots-tag'] ?? '', path).not.toContain('noindex')
    expect(sitemap.match(new RegExp(`<loc>https://cert900\\.com${path}</loc>`, 'g')), path).toHaveLength(1)

    const main = page.getByTestId('domain-page')
    await expect(main).toHaveAttribute('data-exam-id', examId)
    await expect(main).toHaveAttribute('data-domain', String(domain))
    await expect(page).toHaveTitle(content.metaTitle)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://cert900.com${path}`)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', content.description)
    await expect(main.locator('h1')).toHaveCount(1)
    await expect(main.locator('h1')).toContainText(content.name)
    await expect(main.getByTestId('domain-allocation')).toHaveText(`${Math.round(exam.examSplit[domain] * 100)}% of the questions on a Cert900 practice exam`)
    await expect(main.getByTestId('domain-drill')).toHaveAttribute('href', `/exam/${examId}/drill?domain=${domain}`)
    await expect(main.getByTestId('domain-hub')).toHaveAttribute('href', `/study/${examId}`)
    await expect(main.getByTestId('domain-concept')).toHaveCount(content.concepts.length)
    await expect(main.getByTestId('domain-lab')).toHaveCount(DOMAIN_PBQS[examId][domain].length)
    await expect(main.locator('#labs')).toHaveCount(DOMAIN_PBQS[examId][domain].length ? 1 : 0)
    const videos = Object.values(exam.videos).filter(v => v.d === domain)
    expect(await main.getByTestId('domain-video').evaluateAll(a => a.map(e => [e.getAttribute('href'), e.getAttribute('target'), e.getAttribute('rel')])))
      .toEqual(videos.map(v => [v.u, '_blank', 'noopener noreferrer']))
    expect(await main.getByTestId('domain-other').evaluateAll(a => a.map(e => e.getAttribute('href'))))
      .toEqual(DOMAIN_PATHS.filter(p => p !== path && p.startsWith(`/study/${examId}/`)))

    // Samples: visible text, hidden answers until opened, and Quiz markup that matches them.
    const samples = DOMAIN_SAMPLES[examId][domain]
    expect(await main.getByTestId('domain-sample-question').allTextContents()).toEqual(samples.map(s => s.x))
    await expect(main.getByTestId('domain-sample-answer').first()).toBeHidden()
    await main.getByTestId('domain-sample').first().locator('summary').click()
    await expect(main.getByTestId('domain-sample-answer').first()).toContainText(samples[0].o[samples[0].a])

    const graph = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.flatMap(n => JSON.parse(n.textContent!)['@graph'] ?? []))
    const types = graph.map((n: { '@type': string }) => n['@type'])
    for (const type of ['LearningResource', 'FAQPage', 'BreadcrumbList', 'Quiz']) expect(types, `${path} ${type}`).toContain(type)
    const quiz = graph.find((n: { '@type': string }) => n['@type'] === 'Quiz')
    expect(quiz.hasPart.map((q: { text: string }) => q.text)).toEqual(samples.map(s => s.x))
    const faq = graph.find((n: { '@type': string }) => n['@type'] === 'FAQPage')
    expect(faq.mainEntity.map((q: { name: string }) => q.name)).toEqual(content.faq.map(f => f.q))
    const crumbs = graph.find((n: { '@type': string }) => n['@type'] === 'BreadcrumbList')
    expect(crumbs.itemListElement.map((i: { item: string }) => i.item)).toEqual(['https://cert900.com/', `https://cert900.com/study/${examId}`, `https://cert900.com${path}`])

    for (const href of await main.locator('a[href^="/"]').evaluateAll(a => a.map(e => e.getAttribute('href')!))) {
      const target = href.split(/[?#]/, 1)[0]
      expect((await request.get(target)).status(), `${path} -> ${href}`).toBe(200)
    }
  }
})

test('domain pages read fully without JavaScript and fit narrow screens', async ({ browser, baseURL }) => {
  for (const width of [320, 390]) {
    const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width, height: 800 } })
    await context.route('**/*', r => local(r.request().url()) ? r.continue() : r.abort())
    const page = await context.newPage()
    for (const path of DOMAIN_PATHS) {
      await page.goto(path)
      const { examId, domain } = parseDomainPath(path)!
      await expect(page.getByTestId('domain-page').locator('h1')).toBeVisible()
      await expect(page.getByTestId('domain-sample')).toHaveCount(DOMAIN_SAMPLES[examId][domain].length)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${path} @${width}`).toBeLessThanOrEqual(0)
    }
    await context.close()
  }
})

test('the study hub and the guides link to the domain pages', async ({ page }) => {
  for (const hub of STUDY_PATHS) {
    const examId = hub.split('/')[2]
    await page.goto(hub)
    const expected = DOMAIN_PATHS.filter(p => p.startsWith(`${hub}/`))
    expect(await page.getByTestId('hub-domain-page').evaluateAll(a => a.map(e => e.getAttribute('href'))), examId).toEqual(expected)
  }
  const core1 = DOMAIN_PATHS.filter(p => p.startsWith('/study/220-1201/'))
  for (const guide of [GUIDE_PATHS.aplus1, GUIDE_PATHS.aplus]) {
    await page.goto(guide)
    expect(await page.getByTestId('guide-domain-page').evaluateAll(a => a.map(e => e.getAttribute('href'))), guide).toEqual(core1)
  }
  await page.goto(GUIDE_PATHS.aplus2)
  await expect(page.getByTestId('guide-domain-page')).toHaveCount(0)
})

test('practice this domain opens a topic drill with that domain chosen', async ({ page }) => {
  await page.goto('/study/220-1201/virtualization-and-cloud')
  await page.getByTestId('domain-drill').click()
  await expect(page).toHaveURL(/\/exam\/220-1201\/drill\?domain=4$/)
  await expect(page.getByTestId('seg-dom').getByRole('button', { name: '4.0' })).toHaveAttribute('aria-pressed', 'true')
  await page.goto('/exam/220-1201/drill?domain=9')
  await expect(page.getByTestId('seg-dom').getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true')
  await page.goto('/exam/220-1201/drill')
  await expect(page.getByTestId('seg-dom').getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true')
})

test('unknown domain slugs are real 404s', async ({ request }) => {
  for (const path of ['/study/220-1201/nope', '/study/220-1202/networking', '/study/220-1201/networking/extra']) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(404)
  }
})
