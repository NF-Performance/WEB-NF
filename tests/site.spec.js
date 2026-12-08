import { test, expect } from '@playwright/test';
import { activeWord } from '../site/js/hero.js';

const WHATSAPP_HREF = 'https://wa.me/34634753925?text=Hola%2C%20he%20visto%20la%20web%20de%20NF%20Performance%20y%20me%20gustar%C3%ADa%20informaci%C3%B3n%20para%20empezar.';

test('sections-exist', async ({ page }) => {
  await page.goto('/');
  for (const id of ['inicio', 'servicios', 'quienes-somos', 'para-todos', 'centro', 'app', 'contacto']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test('contact-applied', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-contact="whatsapp"]').first()).toHaveAttribute('href', WHATSAPP_HREF);
  await expect(page.locator('[data-contact="phone"]').first()).toHaveAttribute('href', 'tel:+34634753925');
  await expect(page.locator('[data-contact="phone"]:not([data-contact-keep-text])').first()).toHaveText('634 75 39 25');
  await expect(page.locator('[data-contact="email"]').first()).toHaveAttribute('href', 'mailto:infonfperformance@gmail.com');
});

test('services-cta-label', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.services-cta a')).toHaveText('Escríbenos por WhatsApp');
  await expect(page.locator('.services-cta a')).toHaveAttribute('href', /^https:\/\/wa\.me\/34634753925/);
});

test('fonts-local', async ({ page }) => {
  const remoteFontRequests = [];
  page.on('request', request => {
    if (/fonts\.(googleapis|gstatic)\.com/.test(request.url())) remoteFontRequests.push(request.url());
  });
  await page.goto('/');
  expect(remoteFontRequests).toEqual([]);
});

test('display-font', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#inicio-titulo')).toHaveCSS('font-family', /Anton/);
  await expect(page.locator('#servicios-titulo')).toHaveCSS('font-family', /Anton/);
  expect(await page.evaluate(() => document.fonts.check('1em Anton'))).toBe(true);
});

test('services-always-visible', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('[role="tab"], [role="tablist"], [role="tabpanel"]')).toHaveCount(0);
  const panels = page.locator('.service-panel');
  await expect(panels).toHaveCount(4);
  for (const panel of await panels.all()) await expect(panel).toBeVisible();
});

test('services-cta-prominent', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const size = await page.locator('.services-cta p').evaluate(element => parseFloat(getComputedStyle(element).fontSize));
  expect(size).toBeGreaterThanOrEqual(40);
  await expect(page.locator('.services-cta p')).toHaveCSS('font-family', /Anton/);
});

test('services-no-js', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://localhost:4173/');
  for (const name of [
    'Grupos de entrenamiento', 'Entrenamiento personalizado', 'Yoga', 'Pilates',
    'Quiromasaje', 'Presoterapia', 'Planes nutricionales', 'Suplementación',
    'Prevención y recuperación de lesiones', 'Entrenamiento de alto rendimiento',
  ]) await expect(page.locator('#servicios')).toContainText(name);
  await context.close();
});

test('no-help-module', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#ayuda')).toHaveCount(0);
  await expect(page.locator('#servicios h2')).toHaveText('CÓMO TE PODEMOS AYUDAR');
});

test('services-collapsible', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const details = page.locator('.service-details');
  await expect(details).toHaveCount(4);
  const first = details.first();
  await expect(first.locator('h3')).toBeVisible();
  await expect(first.locator('ul')).toBeHidden();
  const summary = first.locator('summary');
  expect((await summary.boundingBox()).height).toBeGreaterThanOrEqual(44);
  await summary.click();
  await expect(first.locator('ul')).toBeVisible();
});

test('section-order', async ({ page }) => {
  await page.goto('/');
  const ids = await page.locator('main > section').evaluateAll(s => s.map(e => e.id));
  expect(ids).toEqual(['inicio', 'servicios', 'para-todos', 'quienes-somos', 'centro', 'app', 'contacto']);
});

test('section-numbers', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#servicios')).toContainText('01');
  await expect(page.locator('#servicios .section-number')).toBeVisible();
});

test('body-size', async ({ page }) => {
  await page.goto('/');
  const fontSize = await page.locator('p').first().evaluate(element => parseFloat(getComputedStyle(element).fontSize));
  expect(fontSize).toBeGreaterThanOrEqual(18);
});

test('no-hero-logo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-logo')).toHaveCount(0);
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
  const box = await page.locator('.hero-actions .button-primary').boundingBox();
  expect(box).not.toBeNull();
  expect(box.y + box.height).toBeLessThanOrEqual(720);
});

test('hero-cta', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Pide tu primera sesión' })).toHaveAttribute('href', WHATSAPP_HREF);
  await expect(page.locator('.hero-actions').getByRole('link', { name: 'Cómo llegar', exact: true })).toHaveAttribute('href', 'https://www.google.com/maps/search/?api=1&query=Calle+Mayor+31+30833+Sangonera+la+Verde');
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

test('hero-words-not-under-header', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.75));
  await page.waitForTimeout(500);
  await page.locator('#hero-media video').evaluate(element => {
    element.pause();
    element.currentTime = 1;
    element.dispatchEvent(new Event('seeked'));
  });
  const visibleOrOverlapping = await page.evaluate(() => {
    const words = document.querySelector('.hero-words');
    const header = document.querySelector('.site-header');
    const wordsStyle = getComputedStyle(words);
    const a = words.getBoundingClientRect();
    const b = header.getBoundingClientRect();
    const intersects = a.width > 0 && a.height > 0 && b.width > 0 && b.height > 0 && !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
    return wordsStyle.opacity !== '0' && intersects;
  });
  expect(visibleOrOverlapping).toBe(false);
});

test('services-complete', async ({ page }) => {
  await page.goto('/');
  const services = page.locator('#servicios');
  for (const text of [
    'Grupos de entrenamiento',
    'Entrenamiento personalizado',
    'Yoga',
    'Pilates',
    'Quiromasaje',
    'Presoterapia',
    'Planes nutricionales',
    'Suplementación',
    'Prevención y recuperación de lesiones',
    'Entrenamiento de alto rendimiento',
  ]) await expect(services).toContainText(text);
});

test('services-readable', async ({ page }) => {
  await page.goto('/');
  const contrast = await page.locator('.service-card li span').first().evaluate(element => {
    const parse = color => color.match(/\d+(?:\.\d+)?/g).slice(0, 3).map(Number).map(channel => {
      const value = channel / 255;
      return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    const luminance = rgb => 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    const foreground = luminance(parse(getComputedStyle(element).color));
    const background = luminance(parse(getComputedStyle(element.closest('.service-card')).backgroundColor));
    return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
  });
  expect(contrast).toBeGreaterThanOrEqual(7);

  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const descriptionSizes = await page.locator('.service-card li span').evaluateAll(elements => elements.map(element => parseFloat(getComputedStyle(element).fontSize)));
    const nameSizes = await page.locator('.service-card strong').evaluateAll(elements => elements.map(element => parseFloat(getComputedStyle(element).fontSize)));
    const introSize = await page.locator('.services-intro p').evaluate(element => parseFloat(getComputedStyle(element).fontSize));
    expect(descriptionSizes.every(size => size >= (viewport.width >= 1024 ? 18 : 17))).toBe(true);
    expect(nameSizes.every(size => size >= 18)).toBe(true);
    expect(introSize).toBeGreaterThanOrEqual(18);
  }
});

test('services-areas', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.service-card')).toHaveCount(4);
});

test('videos-lazy', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const clipRequests = [];
  page.on('request', request => {
    if (/media\/clip-.*\.mp4/.test(request.url())) clipRequests.push(request.url());
  });
  await page.goto('/');
  await page.waitForTimeout(250);
  expect(clipRequests).toEqual([]);
  await page.locator('#servicios').scrollIntoViewIfNeeded();
  await expect.poll(() => clipRequests.length).toBeGreaterThan(0);
});

test('services-reduced-motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const clipRequests = [];
  page.on('request', request => {
    if (/media\/clip-.*\.mp4/.test(request.url())) clipRequests.push(request.url());
  });
  await page.goto('/');
  await page.locator('#servicios').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  expect(await page.locator('video[data-lazy]').evaluateAll(videos => videos.every(video => !video.currentSrc))).toBe(true);
  expect(clipRequests).toEqual([]);
  expect(await page.locator('.service-card, .service-media video').evaluateAll(elements => elements.every(element => {
    const style = getComputedStyle(element);
    return style.transitionDuration === '0s' && style.animationName === 'none';
  }))).toBe(true);
});

test('services-no-horizontal-scroll', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('lidia', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#quienes-somos');
  await expect(section).toContainText('Lydia González Parra');
  await expect(section).toContainText('Soy jugadora profesional de fútbol sala en activo y licenciada en Ciencias de la Actividad Física y del Deporte');
});

test('lidia-photo', async ({ page }) => {
  await page.goto('/');
  const frame = page.locator('.lidia-photo');
  const image = frame.locator('img');
  await frame.scrollIntoViewIfNeeded();
  await expect(image).toBeVisible();
  await expect.poll(() => image.evaluate(element => element.naturalWidth)).toBeGreaterThan(0);
  await expect(image).toHaveAttribute('src', '/img/lydia-640.jpg');
  await expect(image).toHaveAttribute('alt', 'Lydia González Parra, directora de NF Performance');
  const [frameBox, imageBox] = await Promise.all([frame.boundingBox(), image.boundingBox()]);
  expect(frameBox).not.toBeNull();
  expect(imageBox).not.toBeNull();
  expect(Math.abs(imageBox.height - frameBox.height)).toBeLessThanOrEqual(2);
});

test('sarcopenia', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#para-todos');
  await expect(section).toContainText('sarcopenia');
  await expect(section).toContainText('Cuida tus músculos, cuida tu salud');
  await expect(section).toContainText('Para todos.');
});

test('no-fake-stats', async ({ page }) => {
  await page.goto('/');
  const text = await page.locator('body').innerText();
  expect(text).not.toMatch(/\d+\s*\+/);
  expect(text.toLowerCase()).not.toContain('socios');
});

test('gallery', async ({ page }) => {
  await page.goto('/');
  const images = page.locator('#centro img');
  await expect(images).toHaveCount(8);
  for (const image of await images.all()) {
    await expect(image).toHaveAttribute('alt', /.+/);
    await expect(image).toHaveAttribute('loading', 'lazy');
    await expect(image).toHaveAttribute('width', /.+/);
    await expect(image).toHaveAttribute('height', /.+/);
  }
});

test('logo-sized', async ({ page }) => {
  await page.goto('/');
  const missing = await page.locator('img').evaluateAll(images => images
    .filter(image => !image.hasAttribute('width') || !image.hasAttribute('height'))
    .map(image => image.getAttribute('src')));
  expect(missing).toEqual([]);
});

test('netlify-headers', async () => {
  const fs = await import('node:fs/promises');
  const config = await fs.readFile(new URL('../site/netlify.toml', import.meta.url), 'utf8');
  for (const path of ['/fonts/*', '/media/*', '/img/*']) expect(config).toContain(path);
  const flat = config.replace(/\s+/g, ' ');
  expect(flat).toContain('for = "/fonts/*" [headers.values] Cache-Control = "public, max-age=31536000, immutable"');
  expect(flat).toContain('for = "/media/*" [headers.values] Cache-Control = "public, max-age=604800"');
  expect(flat).toContain('for = "/img/*" [headers.values] Cache-Control = "public, max-age=604800"');
});

test('app-section', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#app')).toContainText('El alta se hace en el centro');
  await expect(page.locator('#app a[href="https://nf-performance.netlify.app"]')).toHaveCount(1);
});

test('contact-links', async ({ page }) => {
  await page.goto('/');
  expect(await page.locator('a[href*="wa.me"]').evaluateAll(links => links.map(link => link.getAttribute('href')))).toEqual(Array(7).fill(WHATSAPP_HREF));
  expect(await page.locator('a[href^="tel:"]').evaluateAll(links => links.every(link => link.getAttribute('href') === 'tel:+34634753925'))).toBe(true);
  const contact = page.locator('#contacto');
  await expect(contact.locator('.contact-actions a')).toHaveCount(3);
  await expect(contact.locator('.contact-actions a').nth(0)).toHaveAttribute('href', WHATSAPP_HREF);
  await expect(contact.locator('.contact-actions a').nth(0)).toHaveText(/WhatsApp/);
  await expect(contact.locator('.contact-actions a').nth(1)).toHaveAttribute('href', 'tel:+34634753925');
  await expect(contact.locator('.contact-actions a').nth(1)).toHaveText('Llamar al 634 75 39 25');
  await expect(contact.locator('.contact-actions a').nth(2)).toHaveAttribute('href', 'https://www.google.com/maps/search/?api=1&query=Calle+Mayor+31+30833+Sangonera+la+Verde');
  await expect(contact.locator('.contact-details dd').filter({ hasText: '634 75 39 25' })).toHaveCount(1);
  await expect(contact.locator('.contact-details dd').filter({ hasText: '@performancenf' })).toHaveCount(1);
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
  await expect(page.locator('a[href=""]')).toHaveCount(0);
});

test('seo-meta', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/NF Performance.*Sangonera la Verde/);
  const description = page.locator('meta[name="description"]');
  await expect(description).toHaveCount(1);
  expect((await description.getAttribute('content')).length).toBeGreaterThanOrEqual(120);
  expect((await description.getAttribute('content')).length).toBeLessThanOrEqual(160);
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:description"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/nf-performance-web\.netlify\.app\/img\/og-image\.jpg$/);
  await expect(page.locator('meta[property="og:type"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'es_ES');
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://nf-performance-web.netlify.app/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.svg');
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
});

test('jsonld', async ({ page }) => {
  await page.goto('/');
  const data = await page.locator('script[type="application/ld+json"]').evaluate(element => JSON.parse(element.textContent));
  expect(data['@type']).toContain('HealthClub');
  expect(data.name).toBe('NF Performance');
  expect(data.openingHours).toBe('Mo-Sa 06:30-22:00');
  expect(data.address).toMatchObject({ streetAddress: 'Calle Mayor 31', postalCode: '30833', addressLocality: 'Sangonera la Verde', addressRegion: 'Murcia', addressCountry: 'ES' });
  expect(data).toMatchObject({ telephone: '+34634753925', email: 'infonfperformance@gmail.com', url: 'https://nf-performance-web.netlify.app/' });
  expect(data.sameAs).toContain('https://www.instagram.com/performancenf/');
  expect(data).not.toHaveProperty('aggregateRating');
  expect(data).not.toHaveProperty('review');
  expect(data).not.toHaveProperty('priceRange');
  expect(JSON.stringify(data)).not.toMatch(/\d+\s*\+/);
});

test('seo-files', async ({ request }) => {
  for (const [path, expected] of [['/robots.txt', 'Sitemap:'], ['/sitemap.xml', 'https://nf-performance-web.netlify.app/']]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain(expected);
  }
  for (const path of ['/favicon.svg', '/apple-touch-icon.png', '/img/og-image.jpg']) {
    expect((await request.get(path)).status()).toBe(200);
  }
});

test('og-image-size', async ({ page }) => {
  await page.goto('/');
  const dimensions = await page.evaluate(() => new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
    image.src = '/img/og-image.jpg';
  }));
  expect(dimensions).toEqual({ width: 1200, height: 630 });
});

test('no-iframes', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('iframe')).toHaveCount(0);
});

test('hours', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#contacto');
  await expect(section).toContainText('Lunes a sábado');
  await expect(section).toContainText('6:30');
  await expect(section).toContainText('22:00');
  await expect(section).toContainText('Domingo cerrado');
  const mapLink = section.locator('.contact-map-link');
  await expect(mapLink).toBeVisible();
  const [color, bg] = await mapLink.evaluate((el) => {
    let node = el;
    let background = 'rgba(0, 0, 0, 0)';
    while (node && (background === 'rgba(0, 0, 0, 0)' || background === 'transparent')) {
      background = getComputedStyle(node).backgroundColor;
      node = node.parentElement;
    }
    return [getComputedStyle(el).color, background];
  });
  expect(color).not.toBe(bg);
});

test('footer', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer).toContainText('Entrenamiento cercano en Sangonera la Verde');
  await expect(footer).toContainText('© 2026 NF Performance');
  await expect(footer).not.toContainText('Aviso legal');
  await expect(footer).not.toContainText('Privacidad');
});
