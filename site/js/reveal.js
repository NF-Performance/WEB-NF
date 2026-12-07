export function initReveal() {
  const elements = document.querySelectorAll('.reveal, .gold-rule');
  const showAll = () => elements.forEach(element => element.classList.add('is-visible'));
  if (!document.documentElement.classList.contains('js') || window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof window.IntersectionObserver !== 'function') {
    showAll();
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  elements.forEach(element => observer.observe(element));
  window.setTimeout(showAll, 2500);
}
