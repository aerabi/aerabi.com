import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';
const routes = [
  '/',
  '/career',
  '/books',
  '/press',
  '/sources',
  '/cv',
  '/cv?role=backend',
  '/cv?role=staff',
  '/cv?role=devrel',
  '/imprint.html',
  '/privacy.html',
];
test('pages render identity without JavaScript and all internal links resolve', async ({
  browser,
  request,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const internal = new Set<string>();
  for (const route of routes) {
    const response = await page.goto(`http://127.0.0.1:3100${route}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toBeVisible();
    expect(new URL((await page.locator('link[rel=canonical]').getAttribute('href'))!).href).toBe(
      new URL(route, 'https://aerabi.com').href,
    );
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')!));
    links.forEach((href) => internal.add(href));
    const headings = await page
      .locator('h1,h2,h3,h4')
      .evaluateAll((elements) => elements.map((element) => Number(element.tagName[1])));
    headings.forEach((level, index) => {
      if (index) expect(level).toBeLessThanOrEqual(headings[index - 1] + 1);
    });
  }
  for (const href of internal) {
    const url = new URL(href, 'http://127.0.0.1:3100');
    const response = await request.get(url.pathname + url.search);
    expect(response.ok(), href).toBeTruthy();
    if (url.hash) expect(await response.text(), href).toContain(`id="${url.hash.slice(1)}"`);
  }
  await page.goto('http://127.0.0.1:3100/cv?role=devrel');
  await expect(page.getByRole('link', { name: 'Developer advocacy', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(
    page.getByText('500,000 blog readers reached through technical writing.'),
  ).toBeVisible();
  await page.goto('http://127.0.0.1:3100/?test=nojs');
  await expect(page.getByRole('heading', { name: /Beyond SBOMs/ })).toBeVisible();
  await context.close();
});
test('accessibility, responsive layout, and screenshots', async ({ page }) => {
  await mkdir('reports', { recursive: true });
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: width === 1440 ? 1000 : 844 });
    for (const route of routes) {
      await page.goto(route);
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(audit.violations, `${route} at ${width}px`).toEqual([]);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        `${route} overflows at ${width}`,
      ).toBeTruthy();
      if (route === '/' && width !== 320)
        await page.screenshot({
          path: `reports/after-${width === 1440 ? 'desktop' : 'mobile'}.png`,
          fullPage: true,
        });
    }
  }
  expect(errors).toEqual([]);
});
test('metadata, JSON-LD, legacy anchors, and route fallback', async ({ page, request }) => {
  await page.goto('/');
  for (const id of [
    'home',
    'about',
    'books',
    'speaking',
    'talks',
    'video',
    'meetups',
    'writing',
    'featured-posts',
    'contact',
  ])
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  const data = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(data!)['@graph'][0]['@id']).toBe('https://aerabi.com/#person');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('https://aerabi.com/cv?role=backend');
  expect(await (await request.get('/robots.txt')).text()).toContain('Allow: /');
  expect((await request.get('/missing-page')).status()).toBe(404);
  await page.goto('/cv?role=invalid');
  await expect(page.getByRole('link', { name: 'General', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('clockwork reverses with scroll and respects motion preferences', async ({ page }) => {
  await page.goto('/');
  const wheel = page.locator('use[href="#wheel"]').first();
  const pinion = page.locator('use[href="#pinion"]').first();
  const angle = (gear: typeof wheel) =>
    gear.evaluate((node) => {
      const matrix = new DOMMatrix(getComputedStyle(node).transform);
      return Math.round((Math.atan2(matrix.b, matrix.a) * 180) / Math.PI);
    });
  await expect(wheel).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect.poll(() => angle(wheel)).toBe(40);
  await expect.poll(() => angle(pinion)).toBe(-55);
  await page.evaluate(() => window.scrollTo(0, 200));
  await expect.poll(() => angle(wheel)).toBe(20);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.evaluate(() => window.scrollTo(0, 800));
  await expect.poll(() => angle(wheel)).toBe(0);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(wheel).toBeHidden();
});
