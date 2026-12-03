import { test, expect } from '@playwright/test';
import { activeWord } from '../site/js/hero.js';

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

test('hero-video-source', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect.poll(() => page.locator('#hero-media video').evaluate(video => video.currentSrc)).toMatch(/hero-1920\.mp4$/);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect.poll(() => page.locator('#hero-media video').evaluate(video => video.currentSrc)).toMatch(/hero-1280\.mp4$/);
});

test('hero-video-reduced-motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#hero-media video')).toHaveJSProperty('currentSrc', '');
  await expect(page.locator('.hero-words')).toBeHidden();
});

test('hero-words-sync', async ({ page }) => {
  expect(activeWord(1)).toBe('fuerza');
  expect(activeWord(8)).toBe('salud');
  expect(activeWord(12)).toBe('confianza');
  expect(activeWord(5)).toBeNull();

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const video = page.locator('#hero-media video');
  await video.evaluate(element => element.pause());
  for (const [time, word] of [[1, 'fuerza'], [8, 'salud'], [12, 'confianza'], [5, null]]) {
    await video.evaluate((element, nextTime) => {
      element.currentTime = nextTime;
      element.dispatchEvent(new Event('seeked'));
    }, time);
    await page.evaluate(() => new Promise(requestAnimationFrame));
    if (word) await expect(page.locator('.hero-word.is-active')).toHaveAttribute('data-word', word);
    else await expect(page.locator('.hero-word.is-active')).toHaveCount(0);
  }
});

test('hero-words-no-overlap', async ({ page }) => {
  for (const viewport of [{ width: 360, height: 800 }, { width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.locator('.hero-words').evaluate(element => element.dataset.word = 'fuerza');
    const intersects = await page.evaluate(() => {
      const words = document.querySelector('.hero-words');
      const targets = ['.hero-title', '.hero-lede', '.hero-actions'];
      const a = words.getBoundingClientRect();
      return targets.some(selector => {
        const b = document.querySelector(selector).getBoundingClientRect();
        return a.width > 0 && a.height > 0 && b.width > 0 && b.height > 0 && !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
      });
    });
    expect(intersects).toBe(false);
  }
});
