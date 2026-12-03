import { applyContact } from './contact.js';
import { initReveal } from './reveal.js';
import { initMenu } from './menu.js';
import { initHero } from './hero.js';
import { initVideos } from './videos.js';
import { initServiceTabs } from './tabs.js';

document.documentElement.classList.add('js');
document.querySelectorAll('img[src*="logo-horizontal"]').forEach(image => {
  image.width = 734.224;
  image.height = 96;
});
document.querySelectorAll('#hero-media img').forEach(image => {
  image.width = 960;
  image.height = 540;
});
document.querySelector('.map-illustration')?.setAttribute('aria-label', 'Calle Mayor 31 · Sangonera la Verde — ver en Google Maps');
document.querySelectorAll('.service-media img').forEach(image => {
  const match = image.src.match(/clip-([^./]+)\.jpg$/);
  if (!match || image.parentElement.tagName === 'PICTURE') return;
  const name = match[1];
  const picture = document.createElement('picture');
  const sizes = '(max-width: 720px) 50vw, 25vw';
  for (const type of ['image/avif', 'image/webp']) {
    const source = document.createElement('source');
    const extension = type === 'image/avif' ? 'avif' : 'webp';
    source.type = type;
    source.srcset = `/media/clip-${name}-480.${extension} 480w, /media/clip-${name}-960.${extension} 960w`;
    source.sizes = sizes;
    picture.append(source);
  }
  image.srcset = `/media/clip-${name}-480.jpg 480w, /media/clip-${name}-960.jpg 960w`;
  image.sizes = sizes;
  image.replaceWith(picture);
  picture.append(image);
});
applyContact();
initReveal();
initMenu();
initHero();
initVideos();
initServiceTabs();

const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
if (header && hero) {
  const headerObserver = new IntersectionObserver(([entry]) => header.classList.toggle('scrolled', !entry.isIntersecting), { threshold: 0.05 });
  headerObserver.observe(hero);
}
