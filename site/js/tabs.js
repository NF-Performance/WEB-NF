export function initServiceTabs(root = document) {
  root.querySelectorAll('.service-card').forEach(card => {
    const tab = card.querySelector('[data-service-tab]');
    if (!tab || tab.parentElement.matches('[role="tablist"]')) return;
    const tablist = document.createElement('div');
    tablist.className = 'service-tab-list';
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', tab.textContent.trim());
    tab.replaceWith(tablist);
    tablist.append(tab);
  });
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
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      select(tabs[next].dataset.serviceTab);
      tabs[next].focus();
    });
  });

  root.querySelectorAll('[data-service-target]').forEach(link => {
    link.addEventListener('click', () => select(link.dataset.serviceTarget));
  });
  select(tabs.find(tab => tab.getAttribute('aria-selected') === 'true')?.dataset.serviceTab ?? tabs[0].dataset.serviceTab);
}
