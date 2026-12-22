import { test, expect } from '@playwright/test';

const revealed = '.section-heading, .skill-card, .timeline-item, .contact-form';

test('scrolling reveals sections and never leaves content hidden', async ({ page }) => {
  await page.goto('/');
  const lastCard = page.locator('.skill-card').last();
  await expect(lastCard).toHaveCSS('opacity', '0');
  for (const section of ['#skills .section-heading', '.skill-card:last-child', '.timeline-item:last-child', '.contact-form']) {
    const element = page.locator(section);
    await element.evaluate(node => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(element).toHaveCSS('opacity', '1');
  }
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect.poll(() => page.locator(revealed).evaluateAll(items => items.every(item => getComputedStyle(item).opacity === '1'))).toBe(true);
});

test('reduced motion keeps everything visible without scroll animations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.locator(revealed).evaluateAll(items => items.every(item => getComputedStyle(item).opacity === '1' && getComputedStyle(item).animationName === 'none'))).toBe(true);
});

test('navigation marks the section in view', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'mobile', 'Desktop navigation only');
  await page.goto('/');
  await expect(page.locator('.nav-links a[aria-current]')).toHaveCount(0);
  for (const id of ['skills', 'projects', 'contact']) {
    await page.locator(`#${id}`).evaluate(node => node.scrollIntoView({ behavior: 'instant' }));
    await expect(page.locator('.nav-links a[aria-current="location"]')).toHaveAttribute('href', `#${id}`);
  }
});

test('project image morphs into the detail cover and cleans up afterwards', async ({ page }) => {
  await page.addInitScript(() => {
    window.addEventListener('pagereveal', event => {
      const transition = (event as Event & { viewTransition?: { ready: Promise<void> } }).viewTransition;
      transition?.ready.then(() => {
        document.documentElement.dataset.morph = String(document.getAnimations().some(animation => (animation.effect as KeyframeEffect).pseudoElement === '::view-transition-group(project-cover)'));
      });
    });
  });
  await page.goto('/');
  const card = page.locator('.project-card').first();
  await card.evaluate(node => node.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await card.locator('.project-card__links a').first().click();
  await expect(page).toHaveURL(/\/projects\/luma\/$/);
  await expect(page.locator('h1')).toHaveText('Liora');
  await expect(page.locator('html')).toHaveAttribute('data-morph', /true|false/);
  await expect.poll(() => page.locator('.detail-cover > img').evaluate(node => (node as HTMLElement).style.getPropertyValue('view-transition-name'))).toBe('');
});

test('Turkish letters use the site fonts and load only where needed', async ({ page }) => {
  const loaded = () => page.evaluate(async () => { await document.fonts.ready; return performance.getEntriesByType('resource').map(entry => entry.name).filter(name => name.includes('latin-ext')).map(name => name.split('/').pop()); });
  await page.goto('/');
  await expect.poll(async () => new Set(await loaded()).size).toBe(3);
  const client = await page.context().newCDPSession(page);
  await client.send('DOM.enable');
  await client.send('CSS.enable');
  const { root } = await client.send('DOM.getDocument');
  for (const [selector, family] of [['#about h2', 'Outfit'], ['.about-copy p', 'Inter']]) {
    const { nodeId } = await client.send('DOM.querySelector', { nodeId: root.nodeId, selector });
    await expect.poll(async () => {
      const { fonts } = await client.send('CSS.getPlatformFontsForNode', { nodeId });
      return fonts.every(font => font.isCustomFont && font.familyName.startsWith(family));
    }).toBe(true);
  }
});

test('project filter narrows the list, keeps card numbers and restores all projects', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/en/');
  const filters = page.getByRole('group', { name: 'Filter projects by type' });
  const titles = page.locator('.project-card h3');
  await filters.getByRole('button', { name: 'Shopify' }).click();
  await expect(titles).toHaveText(['Atatürk Digital Archive', 'Custom Shopify Theme Development']);
  await expect(page.locator('.project-card__image > span')).toHaveText(['06', '07']);
  await expect(filters.getByRole('button', { name: 'Shopify' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#projects [role="status"]')).toHaveText('Shopify: 2');
  await filters.getByRole('button', { name: 'Game' }).click();
  await expect(titles).toHaveText(['Mitzi: Draw & Rescue Cats']);
  await filters.getByRole('button', { name: 'All' }).click();
  await expect(titles).toHaveCount(9);
  await expect(page.locator('html')).not.toHaveAttribute('data-transition');
  expect(errors).toEqual([]);
});

test('experience line is drawn while scrolling and complete without motion', async ({ page }) => {
  const progress = () => page.locator('.timeline').evaluate(node => { const { transform } = getComputedStyle(node, '::after'); return transform === 'none' ? 1 : new DOMMatrix(transform).d; });
  await page.goto('/');
  expect(await progress()).toBe(0);
  await page.locator('.timeline').evaluate(node => window.scrollTo({ top: node.getBoundingClientRect().top + window.scrollY + node.clientHeight / 2 - window.innerHeight * .65, behavior: 'instant' }));
  await expect.poll(progress).toBeGreaterThan(.35);
  expect(await progress()).toBeLessThan(.65);
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect.poll(progress).toBe(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  expect(await progress()).toBe(1);
});

test('previews load only on mouse hover and never with reduced motion', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'mobile', 'Mouse only');
  const requested: string[] = [];
  page.on('request', request => { if (request.url().endsWith('.mp4')) requested.push(new URL(request.url()).pathname); });
  await page.goto('/');
  const card = page.locator('.project-card').first();
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  expect(requested).toEqual([]);
  await card.hover();
  await expect(card.locator('.project-preview')).toHaveClass(/--visible/);
  expect(new Set(requested)).toEqual(new Set(['/projects/liora-preview.mp4']));
  await page.mouse.move(0, 0);
  await expect(card.locator('video')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.project-card').nth(1).hover();
  await page.waitForTimeout(400);
  expect(requested).not.toContain('/projects/mitzi-preview.mp4');
});

test('project cards stay still while scrolling', async ({ page }) => {
  await page.goto('/');
  const animated = await page.locator('.project-card, .project-card__content, .project-card__image img').evaluateAll(items => items.filter(item => getComputedStyle(item).animationName !== 'none').length);
  expect(animated).toBe(0);
});
