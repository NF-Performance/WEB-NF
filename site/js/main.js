import { applyContact } from './contact.js?v=20261207b';
import { initReveal } from './reveal.js?v=20261207b';
import { initMenu } from './menu.js?v=20261207b';
import { initHero } from './hero.js?v=20261207b';
import { initVideos } from './videos.js?v=20261207b';

document.documentElement.classList.add('js');
for (const init of [applyContact, initReveal, initMenu, initHero, initVideos]) {
  try { init(); } catch (error) { console.warn('NF Performance init failed', error); }
}

const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
if (header && hero) {
  try {
    const headerObserver = new IntersectionObserver(([entry]) => header.classList.toggle('scrolled', !entry.isIntersecting), { threshold: 0.05 });
    headerObserver.observe(hero);
  } catch (error) { console.warn('NF Performance header observer failed', error); }
}
