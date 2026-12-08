// Gentle "slide in as you scroll" motion for content below the first screen.
//
// Safe by design: content is only ever hidden by this script, and only when it
// starts below the visible area. Without JavaScript, with reduced-motion turned
// on, or in an older browser, every page simply shows as normal.

// Individual items that animate on their own, one after another.
const itemSelector = [
  '.service-card', '.pool-model-card', '.story-model-card', '.photo-gallery-item',
  '.location-card', '.water-product-item', '.water-video-item', '.service-option',
  '.faq-list details', '.trust-band > *', '.offering-list > *', '.equipment-list > *',
  '.cover-benefits-grid > *', '.cover-state-grid > *', '.upgrade-grid > *',
  '.gold-benefits > *', '.store-services > *', '.seasonal-service-details > *',
  '.service-pricing-details > *',
].join(',');
// Sections that are already on screen when a page opens, or that manage their own layers.
const skipSelector = '.home-hero, .page-hero, .pool-service-hero, .compare-dock, dialog, [hidden], .form-honeypot';
const stagger = 80; // Milliseconds between neighbours that appear together.
const duration = 700;

function collectTargets(main) {
  const targets = new Set(main.querySelectorAll(itemSelector));
  const viewport = innerHeight;

  function consider(element, depth) {
    if (element.matches(skipSelector) || element.closest(skipSelector)) return;
    if (targets.has(element)) return;
    const position = getComputedStyle(element).position;
    if (position === 'fixed' || position === 'sticky') return;
    // A block that holds animated items stays still, so nothing moves twice.
    // Very tall blocks are split into their parts for the same reason.
    const holdsItems = element.querySelector(itemSelector);
    const tooTall = element.getBoundingClientRect().height > viewport * 1.2;
    if ((holdsItems || tooTall) && depth < 3 && element.children.length) {
      for (const child of element.children) consider(child, depth + 1);
      return;
    }
    if (!holdsItems) targets.add(element);
  }

  for (const section of main.querySelectorAll(':scope > section')) {
    if (section.matches(skipSelector)) continue;
    for (const child of section.children) consider(child, 1);
  }
  return [...targets].filter(element => !element.closest(skipSelector));
}

export function initializeReveal(main) {
  if (!main || !('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const pending = new Set();
  const finish = element => {
    element.classList.remove('reveal', 'reveal-left', 'reveal-right', 'is-visible');
    element.style.removeProperty('--reveal-delay');
  };
  const observer = new IntersectionObserver(entries => {
    const arriving = [];
    for (const entry of entries) {
      if (entry.isIntersecting) arriving.push(entry.target);
      // Scrolled past already (for example after a jump link): show without motion.
      else if (entry.boundingClientRect.bottom < 0) { observer.unobserve(entry.target); pending.delete(entry.target); finish(entry.target); }
    }
    arriving.forEach((element, index) => {
      observer.unobserve(element);
      pending.delete(element);
      const delay = Math.min(index, 6) * stagger;
      element.style.setProperty('--reveal-delay', `${delay}ms`);
      element.classList.add('is-visible');
      // Hand the element back untouched so hover effects keep their own timing.
      setTimeout(finish, delay + duration + 100, element);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });

  const sideBySide = matchMedia('(min-width: 901px)').matches;
  for (const element of collectTargets(main)) {
    // Leave anything already on screen alone: no flash and no slower first paint.
    if (element.getBoundingClientRect().top < innerHeight * 0.92) continue;
    element.classList.add('reveal');
    // Two-column sections ease in from their own side on larger screens.
    const parent = element.parentElement;
    if (sideBySide && parent.matches('.split-section, .faq-section') && parent.children.length === 2) {
      element.classList.add(element === parent.firstElementChild ? 'reveal-left' : 'reveal-right');
    }
    pending.add(element);
    observer.observe(element);
  }

  // A fast jump (End key, a jump link, a quick flick) can carry content from below
  // the screen to above it without the browser ever reporting it as visible.
  // Sweep for that so nothing is left hidden.
  let sweepQueued = false;
  function sweep() {
    sweepQueued = false;
    for (const element of pending) {
      if (element.getBoundingClientRect().bottom < 0) { observer.unobserve(element); pending.delete(element); finish(element); }
    }
    if (!pending.size) removeEventListener('scroll', queueSweep);
  }
  function queueSweep() {
    if (sweepQueued) return;
    sweepQueued = true;
    setTimeout(sweep, 150);
  }
  if (pending.size) addEventListener('scroll', queueSweep, { passive: true });
}
