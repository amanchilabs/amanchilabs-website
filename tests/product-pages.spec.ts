import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const products = ['dermaprivate', 'campingtally', 'llc-tax']
const pages = products.flatMap(p => [`/apps/${p}/`, `/apps/${p}/privacy/`, `/apps/${p}/terms/`])
// DermaPrivate legal routes redirect to the dedicated site, so they are checked as files.
const local = pages.filter(path => !/dermaprivate\/(privacy|terms)/.test(path))

test('homepage lists products in launch order and links to their pages', async ({ page }) => {
  await page.goto('/#products')
  const links = page.locator('.product-showcase-container a.btn-action')
  await expect(links).toHaveText([/DermaPrivate/, /CampingTally/, /LLCBookKeepingTaxReturn/])
  await links.first().click()
  await expect(page).toHaveURL(/\/apps\/dermaprivate\/$/)
  await expect(page.getByRole('link', { name: 'Explore DermaPrivate' })).toHaveAttribute('href', 'https://www.dermaprivate.app/')
})

test('static pages are self-contained, accessible and fit phone and desktop', async ({ page }) => {
  const origins = new Set<string>()
  page.on('request', request => origins.add(new URL(request.url()).hostname))
  for (const viewport of [{ width: 1440, height: 900 }, { width: 320, height: 700 }]) {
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

test('metadata, drafts, redirects and sitemap are correct', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  for (const path of pages) {
    const html = await (await request.get(path)).text()
    const listed = sitemap.includes(`<loc>https://amanchilabs.com${path}</loc>`)
    expect(listed, path).toBe(!/(privacy|terms)\/$/.test(path))
    expect(html.includes('content="noindex"'), path).toBe(!listed && !path.includes('dermaprivate'))
    if (listed) {
      expect(html).toContain(`<link rel="canonical" href="https://amanchilabs.com${path}">`)
      const data = JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)![1])
      expect(data['@type']).toBe('SoftwareApplication')
      expect(data.offers).toBeUndefined()
      expect(data.aggregateRating).toBeUndefined()
    } else if (path.includes('dermaprivate')) {
      const target = `https://www.dermaprivate.app/${path.split('/')[3]}/`
      expect(html).toContain(`content="0; url=${target}"`)
    } else {
      expect(html).toContain('Not in effect')
    }
    expect(html).not.toMatch(/localhost|apps\.apple\.com|play\.google\.com/)
  }
})

test('shared stylesheet tokens match the homepage tokens', async () => {
  const tokens = await readFile('src/tokens.css', 'utf8')
  const shared = await readFile('public/assets/styles.css', 'utf8')
  for (const [, name, value] of shared.matchAll(/(--color-[\w-]+):\s*(#\w+)/g)) {
    expect(tokens, name).toMatch(new RegExp(`${name}:\\s*${value}`))
  }
})
