export function initServiceTabs(root = document) {
  const tabs = [...root.querySelectorAll('[data-service-tab]')];
  if (!tabs.length) return;
  const panels = [...root.querySelectorAll('.service-panel')];

  const select = area => {
    tabs.forEach(tab => {
      const active = tab.dataset.serviceTab === area;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach(panel => panel.classList.toggle('is-active', panel.dataset.area === area));
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab.dataset.serviceTab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1) + tabs.length) % tabs.length;
      select(tabs[next].dataset.serviceTab);
      tabs[next].focus();
    });
  });

  root.querySelectorAll('[data-service-target]').forEach(link => {
    link.addEventListener('click', () => select(link.dataset.serviceTarget));
  });
  select(tabs.find(tab => tab.getAttribute('aria-selected') === 'true')?.dataset.serviceTab ?? tabs[0].dataset.serviceTab);
}
