import { routePaths } from '../data/routes.js';
import { initializeForms } from './forms.js';
import { initializeReveal } from './reveal.js';

// Support bookmarks from Dan's original hash-routed draft, without intercepting
// ordinary section anchors such as #main and #seasonal-pricing-title.
function followLegacyBookmark() {
  const match = location.hash.match(/^#\/([^/]+)\/?$/);
  if (match && routePaths[match[1]]) location.replace(routePaths[match[1]]);
}
followLegacyBookmark();
window.addEventListener('hashchange', followLegacyBookmark);

// Analytics events. window.gtag exists only on the live site, so these do
// nothing on local and preview builds.
export function track(name, details = {}) {
  if (typeof window.gtag === 'function') window.gtag('event', name, details);
}
const storeFor = text => /277-?6444|15065|Granger/i.test(text) ? 'Granger' : /264-?2488|County\+?Road|Elkhart/i.test(text) ? 'Elkhart' : 'Unknown';
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (href.startsWith('tel:')) {
    track('phone_click', { store: storeFor(href), phone_number: href.slice(4), page_path: location.pathname });
  } else if (/google\.com\/maps/.test(href) && /directions/i.test(link.textContent)) {
    const card = link.closest('.location-card');
    track('directions_click', { store: storeFor(card ? card.textContent : href), page_path: location.pathname });
  }
});

const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#mobile-navigation');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.hidden = !open;
}
toggle.addEventListener('click', () => setMenu(menu.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) setMenu(false);
});
const wideScreen = matchMedia('(min-width: 1101px)');
wideScreen.addEventListener('change', () => setMenu(false));

document.addEventListener('click', event => {
  const jump = event.target.closest('[data-scroll-to]');
  if (jump) {
    document.getElementById(jump.dataset.scrollTo)?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start',
    });
  }
  const tab = event.target.closest('[data-option-tab]');
  if (tab) {
    const group = tab.closest('[data-option-group]');
    group.querySelectorAll('[data-option-tab]').forEach(button => {
      const selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    });
  }
  const thumb = event.target.closest('[data-option-thumb]');
  if (thumb) {
    const panel = thumb.closest('.option-panel');
    const image = panel.querySelector('.option-main');
    image.src = thumb.dataset.src;
    image.srcset = thumb.dataset.srcset || '';
    if (thumb.dataset.width) image.width = Number(thumb.dataset.width);
    if (thumb.dataset.height) image.height = Number(thumb.dataset.height);
    image.alt = thumb.dataset.alt;
    panel.querySelectorAll('[data-option-thumb]').forEach(button => {
      button.classList.toggle('is-active', button === thumb);
      button.setAttribute('aria-pressed', String(button === thumb));
    });
  }
});
document.addEventListener('keydown', event => {
  if (!event.target.matches('[data-option-tab]')) return;
  const tabs = [...event.target.closest('[role="tablist"]').querySelectorAll('[role="tab"]')];
  const current = tabs.indexOf(event.target);
  const indexes = { ArrowRight: (current + 1) % tabs.length, ArrowLeft: (current - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 };
  if (!(event.key in indexes)) return;
  event.preventDefault();
  const next = tabs[indexes[event.key]];
  next.click();
  next.focus();
});

initializeForms(document.querySelector('#main'));
initializeReveal(document.querySelector('#main'));
if (document.body.dataset.route === 'new-pools') {
  import('./pool-catalog.js').then(({ initializeCatalog }) => initializeCatalog(document.querySelector('#main')));
}
