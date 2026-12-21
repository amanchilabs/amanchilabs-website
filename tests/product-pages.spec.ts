import { expect, test } from '@playwright/test'
import { access, readFile } from 'node:fs/promises'

const local = [
  '/apps/dermaprivate/',
  '/apps/campingtally/',
  '/apps/campingtally/privacy/',
  '/apps/campingtally/terms/',
  '/apps/campingtally/ai-data/',
  '/apps/campingtally/accessibility/',
  '/apps/campingtally/disclaimer/',
  '/apps/campingtally/community/',
  '/apps/llc-tax/',
  '/apps/llc-tax/privacy/',
  '/apps/llc-tax/terms/',
  '/apps/llc-tax/ai-data/',
  '/apps/llc-tax/accessibility/',
  '/apps/llc-tax/disclaimer/',
  '/disclaimer/',
]

test('homepage lists products in launch order and links to their destinations', async ({ page }) => {
  await page.goto('/#products')
  const links = page.locator('.product-showcase-container a.btn-action')
  await expect(links).toHaveText([/DermaPrivate/, /CampingTally/, /LLCBookKeepingTaxReturn/])
  await links.first().click()
  await expect(page).toHaveURL(/\/apps\/dermaprivate\/$/)
  await expect(page.getByRole('link', { name: 'Visit DermaPrivate Website (dermaprivate.app)' }).first()).toHaveAttribute('href', 'https://www.dermaprivate.app/')
  await expect(page.getByRole('link', { name: 'Explore Mobile App (dermaprivate.app)' }).first()).toHaveAttribute('href', 'https://www.dermaprivate.app/app/')
})

test('static pages are self-contained, accessible and fit phone and desktop', async ({ page }) => {
  const origins = new Set<string>()
  page.on('request', request => origins.add(new URL(request.url()).hostname))
  for (const viewport of [{ width: 1440, height: 900 }, { width: 1280, height: 800 }, { width: 390, height: 844 }, { width: 360, height: 800 }]) {
    await page.setViewportSize(viewport)
    for (const path of local) {
      expect((await page.goto(path))?.status(), path).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
      await expect(page.locator('script:not([type="application/ld+json"])')).toHaveCount(0)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true)
      for (const img of await page.locator('img').all()) {
        await img.scrollIntoViewIfNeeded()
        await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth), { message: path }).toBeGreaterThan(0)
        expect(await img.getAttribute('alt'), path).not.toBeNull()
      }
      await page.goto(path)
      await page.keyboard.press('Tab')
      await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
    }
  }
  expect([...origins].filter(h => !['127.0.0.1', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(h))).toEqual([])
})

test('internal links and anchors resolve', async ({ page, request }) => {
  for (const path of local) {
    await page.goto(path)
    const hrefs = await page.locator('a[href^="/"]').evaluateAll(links => links.map(a => a.getAttribute('href')!))
    for (const href of new Set(hrefs)) expect((await request.get(href.split('#')[0])).status(), href).toBe(200)
  }
})

test('metadata, redirects and sitemap are correct', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])).toEqual([
    'https://amanchilabs.com/',
    'https://amanchilabs.com/apps/dermaprivate/',
    'https://amanchilabs.com/apps/campingtally/',
    'https://amanchilabs.com/apps/campingtally/privacy/',
    'https://amanchilabs.com/apps/campingtally/terms/',
    'https://amanchilabs.com/apps/campingtally/ai-data/',
    'https://amanchilabs.com/apps/campingtally/accessibility/',
    'https://amanchilabs.com/apps/campingtally/disclaimer/',
    'https://amanchilabs.com/apps/campingtally/community/',
    'https://amanchilabs.com/apps/llc-tax/',
    'https://amanchilabs.com/apps/llc-tax/privacy/',
    'https://amanchilabs.com/apps/llc-tax/terms/',
    'https://amanchilabs.com/apps/llc-tax/ai-data/',
    'https://amanchilabs.com/apps/llc-tax/accessibility/',
    'https://amanchilabs.com/apps/llc-tax/disclaimer/',
    'https://amanchilabs.com/privacy.html',
    'https://amanchilabs.com/disclaimer/',
  ])
  for (const path of local) {
    const html = await (await request.get(path)).text()
    expect(html.includes('noindex'), path).toBe(false)
    expect(html).toContain(`<link rel="canonical" href="https://amanchilabs.com${path}">`)
    expect(html).not.toMatch(/localhost|apps\.apple\.com|play\.google\.com/)
  }
  const dpPriv = await (await request.get('/apps/dermaprivate/privacy/')).text()
  expect(dpPriv).toContain('content="0; url=https://www.dermaprivate.app/privacy/"')
  await expect(access('dist/apps/dermaprivate/terms/index.html')).rejects.toThrow()
})

test('shared stylesheet tokens match the homepage tokens', async () => {
  const tokens = await readFile('src/tokens.css', 'utf8')
  const shared = await readFile('public/assets/styles.css', 'utf8')
  for (const [, name, value] of shared.matchAll(/(--color-[\w-]+):\s*(#\w+)/g)) {
    expect(tokens, name).toMatch(new RegExp(`${name}:\\s*${value}`))
  }
})
