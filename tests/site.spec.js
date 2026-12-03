import { test, expect } from '@playwright/test';

test('sections-exist', async ({ page }) => {
  await page.goto('/');
  for (const id of ['inicio', 'servicios', 'quienes-somos', 'despues-de-los-40', 'centro', 'app', 'contacto']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test('contact-applied', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-contact="whatsapp"]').first()).toHaveAttribute('href', 'https://wa.me/34634753925');
  await expect(page.locator('[data-contact="phone"]').first()).toHaveAttribute('href', 'tel:+34634753925');
  await expect(page.locator('[data-contact="phone"]').first()).toHaveText('634 75 39 25');
  await expect(page.locator('[data-contact="email"]').first()).toHaveAttribute('href', 'mailto:infonfperformance@gmail.com');
});

test('fonts-local', async ({ page }) => {
  const remoteFontRequests = [];
  page.on('request', request => {
    if (/fonts\.(googleapis|gstatic)\.com/.test(request.url())) remoteFontRequests.push(request.url());
  });
  await page.goto('/');
  expect(remoteFontRequests).toEqual([]);
});

test('body-size', async ({ page }) => {
  await page.goto('/');
  const fontSize = await page.locator('p').first().evaluate(element => parseFloat(getComputedStyle(element).fontSize));
  expect(fontSize).toBeGreaterThanOrEqual(18);
});

test('logo-animates', async ({ page }) => {
  await page.goto('/');
  const ring = page.locator('#nf-ring');
  await expect(ring).toHaveAttribute('stroke-dasharray', /\d/);
  await expect(ring).toHaveCSS('animation-name', /nf-ring-draw|none/);
  await expect(page.locator('#nf-n')).toHaveCount(1);
  await expect(page.locator('#nf-f')).toHaveCount(1);
});

test('reduced-motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('h1')).toHaveCSS('opacity', '1');
});

test('no-js-content-visible', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://localhost:4173/');
  await expect(page.locator('h1')).toBeVisible();
  for (const heading of await page.locator('h2').all()) await expect(heading).toBeVisible();
  await context.close();
});

test('mobile-menu', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  const toggle = page.locator('[aria-controls="menu"]');
  const menu = page.locator('#menu');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(menu.locator('a')).toHaveCount(4);
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('no-horizontal-scroll', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test('hero-fits-mobile', async ({ page }) => {
  for (const viewport of [{ width: 360, height: 800 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    for (const locator of [
      page.locator('#inicio-titulo'),
      page.locator('.hero-lede'),
      page.locator('.hero-actions a'),
      page.locator('.eyebrow'),
    ]) {
      for (const box of await locator.evaluateAll(elements => elements.map(element => {
        const rect = element.getBoundingClientRect();
        return { x: rect.x, width: rect.width };
      }))) {
        expect(box.x).toBeGreaterThanOrEqual(8);
        expect(box.x + box.width).toBeLessThanOrEqual(viewport.width - 8);
      }
    }
  }
});

test('logo-negative-on-hero', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.brand-lockup img:visible')).toHaveAttribute('src', /negativo/);
});

test('hero-cta-above-fold', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  const box = await page.locator('.button-primary').boundingBox();
  expect(box).not.toBeNull();
  expect(box.y + box.height).toBeLessThanOrEqual(720);
});

test('hero-cta', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Pide tu primera sesión' })).toHaveAttribute('href', 'https://wa.me/34634753925');
  await expect(page.getByRole('link', { name: 'Cómo llegar' })).toHaveAttribute('href', 'https://www.google.com/maps/search/?api=1&query=Calle+Mayor+31+30833+Sangonera+la+Verde');
});
