/**
 * Tabs for the homepage sections (results, how we work, testimonials).
 * Markup: [data-hm-tabs] containing [role=tablist] > [role=tab][aria-controls],
 * and [role=tabpanel] elements. Arrow keys, Home and End move between tabs.
 * ES modules run once, so importing this from several components is safe.
 */
function initTabs(root: HTMLElement) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls') || '');
      if (!panel) return;
      panel.hidden = !on;
      if (on) { panel.classList.remove('is-in'); void panel.offsetWidth; panel.classList.add('is-in'); }
    });
    if (focus) tab.focus();
    root.dispatchEvent(new CustomEvent('hm:tab', { detail: tab }));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const k = e.key;
      let j = -1;
      if (k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % tabs.length;
      else if (k === 'ArrowLeft' || k === 'ArrowUp') j = (i - 1 + tabs.length) % tabs.length;
      else if (k === 'Home') j = 0;
      else if (k === 'End') j = tabs.length - 1;
      if (j < 0) return;
      e.preventDefault();
      select(tabs[j], true);
    });
  });
}

document.querySelectorAll<HTMLElement>('[data-hm-tabs]').forEach((root) => {
  if (root.dataset.hmTabsReady) return;
  root.dataset.hmTabsReady = '1';
  initTabs(root);
});
