import { test, expect } from '@playwright/test';
import { seo } from '../src/app/data/seo.mjs';
import { interfaceText } from '../src/app/data/interfaceText';
import { projectDetails } from '../src/app/data/projectDetails.mjs';
import { detailLabels } from '../src/app/data/detailLabels';
import { projectPath } from '../src/app/utils/routes.mjs';
import { translations } from '../src/app/data/i18n';

test.beforeEach(async ({ page }) => {
  // Remote stock photos/fonts are not required for functional tests; use a deterministic image response.
  await page.route(/https:\/\/(?:images\.unsplash\.com|ataturkarsivi\.com)\//, route => route.fulfill({
    contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="#20394b"/></svg>',
  }));
});

for (const language of ['tr', 'en', 'de'] as const) {
  for (const theme of ['light', 'dark']) {
    test(`${language} / ${theme}: content, metadata, labels, layout and navigation`, async ({ page }, testInfo) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      await page.addInitScript(({ language, theme }) => {
        localStorage.setItem('portfolio-language', language);
        localStorage.setItem('portfolio-theme', theme);
      }, { language, theme });
      await page.goto(language === 'tr' ? '/' : `/${language}/`);
      await expect(page).toHaveTitle(seo[language].title);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.locator('html')).toHaveClass(theme === 'dark' ? /dark/ : /^$/);
      await expect(page.locator('h1')).toHaveText('Melisa Uyar');
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', seo[language].description);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', seo[language].title);
      await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute('content', seo[language].description);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://melisauyar.com${language === 'tr' ? '/' : `/${language}/`}`);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://melisauyar.com/social-preview.png');
      await expect(page.getByRole('combobox', { name: interfaceText[language].languageLabel })).toBeVisible();
      await expect(page.locator('.portrait-frame img')).toHaveAttribute('alt', interfaceText[language].portraitAlt);
      await expect(page.locator('.project-card')).toHaveCount(9);
      const copy = translations[language];
      for (const [index, summary] of copy.projectSummaries.entries()) {
        await expect(page.locator('.project-card').nth(index)).toContainText(summary);
      }
      await expect(page.locator('.nav-links a[href="#experience"]')).toHaveText(copy.nav[3]);
      await expect(page.locator('.timeline-item').first()).toContainText(copy.experienceDescriptions[0]);
      await expect(page.locator('.timeline-item').first()).not.toContainText(/müşteriler|\bclients\b|\bKunden\b|Freelance|Self-Employed/);
      await expect(page.locator('#about')).toContainText(copy.about);
      for (const index of [0, 2, 4]) {
        await expect(page.locator('.project-card').nth(index).locator('.project-card__meta')).toContainText(copy.projectYears[index]);
      }
      if (testInfo.project.name === 'mobile') {
        await expect(page.locator('.hero__actions .button')).toBeInViewport({ ratio: 1 });
        await expect(page.locator('.hero__summary')).toBeHidden();
        const title = await page.locator('.hero__title').boundingBox();
        const action = await page.locator('.hero__actions .button').boundingBox();
        const portrait = await page.locator('.portrait-wrap').boundingBox();
        expect(title!.y + title!.height).toBeLessThan(action!.y);
        expect(action!.y + action!.height).toBeLessThan(portrait!.y);
        expect(portrait!.width).toBeLessThanOrEqual(200);
      }
      await expect(page.locator('vite-error-overlay')).toHaveCount(0);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await page.screenshot({ path: testInfo.outputPath(`${language}-${theme}.png`) });
      await page.locator('.hero__actions .button').click();
      await expect(page).toHaveURL(/#projects$/);
      await expect(page.locator('#projects h2')).toBeInViewport();
      expect(errors).toEqual([]);
    });
  }
}

test('language switch updates metadata, URL and back/forward history', async ({ page }) => {
  await page.goto('/tr/');
  await page.locator('select').selectOption('en');
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page).toHaveTitle(seo.en.title);
  await page.locator('select').selectOption('de');
  await expect(page).toHaveTitle(seo.de.title);
  await page.goBack();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.goBack();
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
  await page.goForward();
  await expect(page).toHaveTitle(seo.en.title);
  await page.reload();
  await expect(page).toHaveTitle(seo.en.title);
});

for (const language of ['tr', 'en', 'de'] as const) {
  test(`compact phone layout: ${language}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(language === 'tr' ? '/' : `/${language}/`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.hero__actions .button')).toBeInViewport({ ratio: 1 });
    const overflowing = await page.locator('body *').evaluateAll(elements => elements
      .filter(element => element.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
      .map(element => ({ tag: element.tagName, className: element.className, text: element.textContent?.slice(0, 70) })));
    expect(overflowing).toEqual([]);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}

for (const [timezoneId, locale, expected] of [
  ['Europe/Istanbul', 'en-US', 'tr'],
  ['Europe/Berlin', 'tr-TR', 'de'],
  ['America/New_York', 'tr-TR', 'en'],
  ['Europe/Paris', 'fr-FR', 'en'],
  ['UTC', 'de-DE', 'de'],
] as const) {
  test(`first visit picks the language from the visitor country: ${timezoneId} / ${locale} → ${expected}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ timezoneId, locale, baseURL });
    const page = await context.newPage();
    const home = expected === 'tr' ? '/' : `/${expected}/`;
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', expected);
    await expect(page).toHaveURL(new RegExp(`${home}$`));
    await expect(page).toHaveTitle(seo[expected].title);
    await context.clearCookies();
    await page.evaluate(() => localStorage.clear());
    await page.goto('/projects/luma/');
    await expect(page.locator('html')).toHaveAttribute('lang', expected);
    // An explicit choice wins over the detected country on later visits.
    await page.locator('select').selectOption('tr');
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await context.close();
  });
}

test('invalid preferences fall back safely', async ({ page }) => {
  await page.addInitScript(() => { localStorage.setItem('portfolio-language', '__proto__'); localStorage.setItem('portfolio-theme', 'invalid'); });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('blocked storage does not break rendering or language/theme controls', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new DOMException('Blocked', 'SecurityError'); };
    Storage.prototype.setItem = () => { throw new DOMException('Blocked', 'SecurityError'); };
  });
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await page.locator('select').selectOption('en');
  await expect(page).toHaveTitle(seo.en.title);
  await page.locator('.nav-actions > .icon-button').first().click();
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('theme toggle persists on reload', async ({ page }) => {
  await page.goto('/');
  await page.locator('.nav-actions > .icon-button').first().click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.locator('.nav-actions > .icon-button').first().click();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('skip link is first keyboard target and focuses main', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('mobile menu traps focus, closes on Escape and focuses the destination', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Mobile navigation only');
  await page.goto('/en/');
  const menu = page.locator('.menu-button');
  const firstLink = page.locator('#main-navigation a').first();
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(firstLink).toBeFocused();
  await expect(page.locator('main')).toHaveAttribute('inert', '');
  await menu.focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('header .logo')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(menu).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeFocused();
  await expect(page.locator('main')).not.toHaveAttribute('inert', '');
  await menu.click();
  await page.locator('#main-navigation a[href="#projects"]').click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#projects')).toBeFocused();
  await expect(page).toHaveURL(/#projects$/);
  await menu.click();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('main')).not.toHaveAttribute('inert', '');
});

test('reduced motion shows a full static phrase without a cursor', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/');
  await expect(page.locator('.hero__eyebrow span')).toHaveText('FULL-STACK DEVELOPER');
  await expect(page.locator('.hero__eyebrow')).not.toHaveAttribute('aria-label');
  await expect(page.locator('.hero__eyebrow i')).toHaveCount(0);
  const before = await page.locator('.hero__eyebrow').textContent();
  await page.waitForTimeout(600);
  expect(await page.locator('.hero__eyebrow').textContent()).toBe(before);
});

test('broken portrait and project images have localized fallbacks', async ({ page }) => {
  await page.route('**/profile.webp', route => route.abort());
  await page.route('**/projects/liora-card.webp', route => route.abort());
  await page.goto('/en/');
  await expect(page.locator('.portrait-frame .image-fallback')).toHaveAttribute('aria-label', /Portrait of Melisa Uyar.*Image unavailable/);
  await page.locator('.project-card').first().scrollIntoViewIfNeeded();
  await expect(page.locator('.project-card').first().locator('.image-fallback')).toHaveAttribute('aria-label', /Liora.*Image unavailable/);
  await page.locator('select').selectOption('de');
  await expect(page.locator('.portrait-frame .image-fallback')).toHaveAttribute('aria-label', /Porträt.*Bild nicht verfügbar/);
});

test('published CV downloads the actual PDF in every language', async ({ page, request }) => {
  for (const [language, file] of [['tr', 'melisa-uyar-cv.pdf'], ['en', 'melisa-uyar-cv.pdf'], ['de', 'melisa-uyar-lebenslauf.pdf']] as const) {
    const response = await request.get(`/${file}`);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('application/pdf');
    const pdf = await response.body();
    expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
    expect(pdf.length).toBeGreaterThan(1000);
    await page.goto(language === 'tr' ? '/' : `/${language}/`);
    const link = page.getByRole('link', { name: translations[language].resume, exact: true });
    await expect(link).toHaveAttribute('href', `/${file}`);
    await expect(link).toHaveAttribute('download', '');
    const pendingDownload = page.waitForEvent('download');
    await link.click();
    const download = await pendingDownload;
    expect(download.suggestedFilename()).toBe(file);
    expect(await download.failure()).toBeNull();
  }
});

test('missing CV or HTML fallback never creates a fake download', async ({ page }) => {
  await page.route('**/melisa-uyar-cv.pdf', route => route.fulfill({ status: 200, contentType: 'text/html', body: '<html>SPA fallback</html>' }));
  await page.goto('/en/');
  await expect(page.locator('a[download]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Request my résumé' })).toHaveAttribute('href', /^mailto:/);
});

test('CV network failure keeps a working email alternative', async ({ page }) => {
  await page.route('**/melisa-uyar-lebenslauf.pdf', route => route.abort());
  await page.goto('/de/');
  await expect(page.getByRole('link', { name: 'Lebenslauf anfragen' })).toBeVisible();
  await expect(page.locator('a[download]')).toHaveCount(0);
});

test('PDF availability enables the real download mechanism (test fixture)', async ({ page }) => {
  await page.route('**/melisa-uyar-cv.pdf', route => route.fulfill({ contentType: 'application/pdf', body: '%PDF-1.4\n% Test fixture, not a résumé\n%%EOF' }));
  await page.goto('/en/');
  const link = page.getByRole('link', { name: 'Download résumé' });
  await expect(link).toHaveAttribute('download', '');
  const download = page.waitForEvent('download');
  await link.click();
  expect((await download).suggestedFilename()).toBe('melisa-uyar-cv.pdf');
});

test('links, local assets and static language metadata are valid', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page.locator('a').evaluateAll(links => links.map(link => link.getAttribute('href')!));
  for (const href of hrefs) {
    expect(href).toMatch(/^(#.+|https:\/\/.+|mailto:.+|tel:.+|\/melisa-uyar-cv\.pdf|\/(?:en\/|de\/)?projects\/[a-z-]+\/)$/);
    if (href.startsWith('#')) await expect(page.locator(href)).toHaveCount(1);
  }
  await expect(page.getByRole('link', { name: 'GitHub', exact: true }).first()).toHaveAttribute('href', 'https://github.com/melisau');
  await expect(page.getByRole('link', { name: 'LinkedIn', exact: true }).first()).toHaveAttribute('href', /^https:\/\/www.linkedin.com\/in\//);
  for (const url of ['/favicon.svg', '/social-preview.png', '/profile.webp', '/projects/liora.webp', '/projects/liora-card.webp', '/projects/liora-openings.webp', '/projects/liora-guests.webp', '/projects/liora-photos.webp', '/projects/mitzi-card.webp', '/projects/liora-mobile.webp', '/projects/rogi.png', '/projects/be-a-real-developer.png', '/projects/budget-buddy.png', '/projects/journal.png', '/projects/scraply-landing.webp', '/projects/scraply-landing-phone.webp', '/projects/scraply-how-it-works.webp', '/projects/mitzi-gameplay.webp', '/projects/mitzi-home.webp', '/projects/mitzi-store-draw.webp', '/projects/mitzi-store-rescue.webp', '/projects/mitzi-store-home.webp', '/projects/mitzi-store-neo.webp', '/projects/mitzi-store-forest.webp', '/projects/mitzi-store-duck.webp', '/projects/navilo.svg']) {
    const response = await request.get(url);
    expect(response.ok(), url).toBe(true);
    expect(response.headers()['content-type'], url).toMatch(/^image\//);
  }
  for (const language of ['tr', 'en', 'de'] as const) {
    const response = await request.get(language === 'tr' ? '/' : `/${language}/`);
    const html = await response.text();
    expect(html).toContain(`<html lang="${language}">`);
    expect(html).toContain(seo[language].description);
    expect(html).toContain('summary_large_image');
    expect(html).not.toContain('Shopify Developer &amp; Frontend Engineer');
  }
});

for (const language of ['tr', 'en', 'de'] as const) {
  test(`all project detail pages: ${language}, direct URL, localized content and static metadata`, async ({ page, request }) => {
    test.setTimeout(90000);
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const [index, project] of projectDetails.entries()) {
      await page.addInitScript(theme => localStorage.setItem('portfolio-theme', theme), index % 2 ? 'dark' : 'light');
      const path = projectPath(project.slug, language);
      await page.goto(path);
      await expect(page).toHaveTitle(`${project.title} — Melisa Uyar`);
      await expect(page.locator('h1')).toHaveText(project.title);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.locator('#detail-purpose h2')).toHaveText(detailLabels[language].purpose);
      await expect(page.locator('#detail-role')).toContainText(project.copy[language].role);
      await expect(page.locator('#detail-features li')).toHaveCount(project.copy[language].features.length);
      await expect(page.locator('#detail-limits')).toHaveCount(0);
      await expect(page.locator('a[href="#detail-limits"]')).toHaveCount(0);
      await expect(page.getByText(detailLabels[language].limits, { exact: true })).toHaveCount(0);
      await expect(page.getByText(detailLabels[language].noDemo, { exact: true })).toHaveCount(0);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      const html = await (await request.get(path)).text();
      expect(html).toContain(project.copy[language].tagline);
      expect(html).toContain(`<html lang="${language}">`);
      expect(html).toContain('og:title');
    }
    expect(errors).toEqual([]);
  });
}

test('reviewed project content retains current features and source revisions in every language', () => {
  const highlights = {
    luma: [/390 px|390-px/, /GSAP/, /WebP/],
    'mitzi-paw-path': [/Neo/, /70/, /IL2CPP/],
    'pin-paper-journal': [/AES-256-GCM/, /IndexedDB/, /yerel|local|lokal/i],
    'be-a-real-developer': [/1[.,]312/, /13/, /QuickJS/, /Docker/],
    'budget-buddy': [/Supabase Auth/, /Groq/, /hreflang/, /Docker/, /Caddy/],
    rogi: [/Chromium/, /Neon/, /Babel/],
  };
  for (const [slug, patterns] of Object.entries(highlights)) {
    const project = projectDetails.find(item => item.slug === slug)!;
    expect(project.reviewedAt).toBe(({ 'budget-buddy': '2026-11-16', 'pin-paper-journal': '2026-12-15', 'mitzi-paw-path': '2026-12-19' } as Record<string, string>)[slug] ?? '2026-10-21');
    expect(Object.values(project.sourceRevisions ?? {}).length).toBeGreaterThan(0);
    for (const revision of Object.values(project.sourceRevisions ?? {})) expect(revision).toMatch(/^[a-f0-9]{40}$/);
    expect(project.sources.length).toBeGreaterThanOrEqual(2);
    for (const language of ['tr', 'en', 'de'] as const) {
      const content = project.copy[language];
      expect(content.features.length).toBeGreaterThanOrEqual(6);
      const text = [content.tagline, content.scope, ...content.features, content.architecture, ...content.decisions, ...content.challenges].join(' ');
      for (const pattern of patterns) expect(text).toMatch(pattern);
    }
  }
  const journal = projectDetails.find(item => item.slug === 'pin-paper-journal')!;
  expect(journal.editorialNote).toContain('not claimed as a deployed release');
  const rogi = projectDetails.find(item => item.slug === 'rogi')!;
  expect(rogi.liveUrl).toBeUndefined();
  for (const slug of ['ataturk-digital-archive', 'shopify-theme-development']) {
    expect(projectDetails.find(item => item.slug === slug)!.reviewedAt).toBe('2026-10-08');
  }
});

test('card opens details, language keeps the project, zoom dialog supports Escape and next/back links work', async ({ page }, testInfo) => {
  await page.goto('/en/');
  await page.locator('.project-card').first().locator('.project-detail-link').click();
  await expect(page).toHaveURL(/\/en\/projects\/luma\/$/);
  await expect(page.locator('h1')).toHaveText('Liora');
  await page.screenshot({ path: testInfo.outputPath('project-detail.png') });
  await page.locator('select').selectOption('de');
  await expect(page).toHaveURL(/\/de\/projects\/luma\/$/);
  await expect(page.locator('#detail-purpose h2')).toHaveText(detailLabels.de.purpose);
  await page.reload();
  await expect(page.locator('h1')).toHaveText('Liora');
  const zoom = page.locator('.detail-media-button').first();
  await zoom.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('button', { name: detailLabels.de.close })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(zoom).toBeFocused();
  await page.locator('.detail-next').click();
  await expect(page.locator('h1')).toHaveText('Mitzi: Draw & Rescue Cats');
  await page.locator('.detail-back').click();
  await expect(page).toHaveURL(/\/de\/#projects$/);
  await expect(page.locator('.project-card')).toHaveCount(9);
});

for (const language of ['tr', 'en', 'de'] as const) {
  test(`Mitzi store screenshots: card, gallery, zoom and focus (${language})`, async ({ page }, testInfo) => {
    const project = projectDetails.find(item => item.slug === 'mitzi-paw-path')!;
    await page.goto(language === 'tr' ? '/' : `/${language}/`);
    const card = page.locator('.project-card').nth(1);
    await expect(card).not.toHaveClass(/project-card--contain/);
    await expect(card.locator('img')).toHaveAttribute('src', '/projects/mitzi-card.webp');
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator('img')).toHaveCSS('object-fit', 'cover');
    await card.locator('.project-detail-link').click();
    await expect(page).toHaveURL(new RegExp(`${projectPath(project.slug, language)}$`));
    await expect(page.locator('.detail-cover img')).toHaveAttribute('src', '/projects/mitzi-store-neo.webp');
    await expect(page.locator('#detail-media .detail-media-button')).toHaveCount(6);
    for (const [index, item] of project.gallery!.entries()) {
      const button = page.locator('#detail-media .detail-media-button').nth(index);
      await button.scrollIntoViewIfNeeded();
      const image = button.locator('img');
      await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth)).toBe(1920);
      await expect(image).toHaveAttribute('src', item.image);
      await expect(image).toHaveAttribute('alt', `${project.title} — ${item.captions[language]}`);
      const box = await image.boundingBox();
      expect(box!.width / box!.height).toBeCloseTo(16 / 9, 2);
      await button.click();
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await expect(dialog.locator('img')).toHaveAttribute('src', item.image);
      await expect(dialog.locator('img')).toHaveCSS('object-fit', 'contain');
      await expect(dialog.locator('p')).toHaveText(item.captions[language]);
      await expect(page.getByRole('button', { name: detailLabels[language].close })).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(dialog).not.toBeVisible();
      await expect(button).toBeFocused();
    }
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`mitzi-gallery-${language}.png`) });
  });
}

test('unknown project renders a localized noindex state', async ({ page }) => {
  await page.goto('/en/projects/missing-project/');
  await expect(page.locator('h1')).toHaveText(detailLabels.en.notFound);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.getByRole('link', { name: detailLabels.en.back })).toHaveAttribute('href', '/en/#projects');
});
