export function initVideos(root = document) {
  if (typeof window.IntersectionObserver !== 'function') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection?.saveData === true;
  if (reduced || saveData) return;
  const videos = [...root.querySelectorAll('video[data-lazy]')];
  const loadVideo = video => {
    if (video.src || !video.dataset.src) return;
    video.src = video.dataset.src;
    video.load();
  };
  const playVideo = video => { const attempt = video.play(); if (attempt?.catch) attempt.catch(() => {}); };
  const lazyObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { loadVideo(entry.target); lazyObserver.unobserve(entry.target); }
  }), { rootMargin: '200px' });
  const visibleObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting && entry.intersectionRatio >= 0.5) playVideo(entry.target);
    else entry.target.pause();
  }), { threshold: [0, 0.5] });
  const canHover = window.matchMedia('(hover: hover)').matches;
  videos.forEach(video => {
    lazyObserver.observe(video); visibleObserver.observe(video);
    if (canHover) {
      const card = video.closest('.service-card');
      card?.addEventListener('mouseenter', () => { if (video.src) playVideo(video); });
      card?.addEventListener('mouseleave', () => video.pause());
    }
  });
}
