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
