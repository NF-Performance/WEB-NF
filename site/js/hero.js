const WORD_RANGES = [
  ['fuerza', 0.15, 3.7],
  ['salud', 7.25, 10.9],
  ['confianza', 11.05, 13.4],
];
const CUT_POINTS = [0, 2, 3.8, 5.4, 7.2, 9.2, 11, 13.58];

export function activeWord(time) {
  const match = WORD_RANGES.find(([, start, end]) => time >= start && time <= end);
  return match ? match[0] : null;
}

function cutIndex(time) {
  let index = 0;
  CUT_POINTS.forEach((point, candidate) => {
    if (time >= point) index = candidate;
  });
  return index;
}

export function initHero(root = document) {
  if (typeof window.IntersectionObserver !== 'function') return;
  const hero = root.querySelector('.hero');
  const media = root.querySelector('#hero-media');
  const video = media?.querySelector('video');
  const source = video?.querySelector('source');
  const words = root.querySelector('.hero-words');
  if (!hero || !media || !video || !source || !words) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection?.saveData === true;
  if (reduced || saveData) {
    words.hidden = true;
    return;
  }

  const wordElements = [...words.querySelectorAll('.hero-word')];
  const beat = words.querySelector('.hero-word-beat');
  let frameId = 0;
  let lastCut = -1;
  let wasPlaying = false;
  let visibilityFrameId = 0;

  function updateWordsVisibility() {
    const header = root.querySelector('.site-header');
    const wordsBox = words.getBoundingClientRect();
    const heroBox = hero.getBoundingClientRect();
    const headerBox = header?.getBoundingClientRect();
    const intersectsHeader = headerBox && wordsBox.width > 0 && wordsBox.height > 0 && !(wordsBox.right <= headerBox.left || wordsBox.left >= headerBox.right || wordsBox.bottom <= headerBox.top || wordsBox.top >= headerBox.bottom);
    words.classList.toggle('is-obscured', heroBox.bottom <= window.innerHeight * 0.6 || intersectsHeader);
  }

  function scheduleWordsVisibility() {
    if (visibilityFrameId) return;
    visibilityFrameId = requestAnimationFrame(() => {
      visibilityFrameId = 0;
      updateWordsVisibility();
    });
  }

  updateWordsVisibility();
  window.addEventListener('scroll', scheduleWordsVisibility, { passive: true });
  window.addEventListener('resize', scheduleWordsVisibility, { passive: true });

  function render(time, animateBeat = true) {
    const word = activeWord(time);
    wordElements.forEach(element => element.classList.toggle('is-active', element.dataset.word === word));
    const nextCut = cutIndex(time);
    if (animateBeat && nextCut !== lastCut) {
      beat?.classList.remove('is-beating');
      void beat?.offsetWidth;
      beat?.classList.add('is-beating');
    }
    lastCut = nextCut;
  }

  function frame() {
    if (!video.paused && !video.ended) {
      render(video.currentTime);
      frameId = requestAnimationFrame(frame);
    }
  }

  video.addEventListener('playing', () => {
    media.classList.add('is-playing');
    cancelAnimationFrame(frameId);
    render(video.currentTime);
    frameId = requestAnimationFrame(frame);
  });
  video.addEventListener('pause', () => cancelAnimationFrame(frameId));
  video.addEventListener('timeupdate', () => render(video.currentTime, false));
  video.addEventListener('seeked', () => render(video.currentTime));

  const smallScreen = window.innerWidth < 1024 || (window.screen?.width ?? window.innerWidth) < 1024;
  source.src = `/${smallScreen ? source.dataset.srcSm : source.dataset.srcLg}`;
  video.load();
  const playAttempt = video.play();
  if (playAttempt?.catch) playAttempt.catch(() => {});

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (wasPlaying) video.play().catch(() => {});
    } else {
      wasPlaying = !video.paused;
      video.pause();
    }
  }, { threshold: 0.01 });
  observer.observe(hero);
}
