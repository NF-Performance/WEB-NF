import { applyContact } from './contact.js';
import { initReveal } from './reveal.js';
import { initMenu } from './menu.js';
import { initHero } from './hero.js';
import { initVideos } from './videos.js';
import { initServiceTabs } from './tabs.js';

document.documentElement.classList.add('js');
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
