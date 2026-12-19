// Motion on this site has two modes:
//
//   full   smooth scrolling, reveals, counters, loops. The default on every device, whatever it asks for
//          (Tiaan's standing decision: the animations always play).
//   hold   nothing moves by itself. Scrolling is the browser's own, reveals show at once, loops stop. The scroll
//          film still follows the scroll, without easing.
//
// The mode lives on <html data-motion> (set before first paint by the inline script in index.html) and in
// localStorage["sx-motion"]. Nothing here runs during prerender.

const KEY = 'sx-motion';
const listeners = new Set();

export const getMode = () => {
  if (typeof document === 'undefined') return 'full';
  return document.documentElement.getAttribute('data-motion') === 'hold' ? 'hold' : 'full';
};

export const isHold = () => getMode() === 'hold';

export const setMode = (mode) => {
  const m = mode === 'hold' ? 'hold' : 'full';
  document.documentElement.setAttribute('data-motion', m);
  try {
    localStorage.setItem(KEY, m);
  } catch {
    /* private mode: the choice lasts for this visit */
  }
  listeners.forEach((l) => l());
};

export const subscribeMode = (cb) => {
  listeners.add(cb);
  const onStorage = (e) => {
    if (e.key !== KEY) return;
    document.documentElement.setAttribute('data-motion', e.newValue === 'hold' ? 'hold' : 'full');
    cb();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
};

// The one Lenis instance, so every part of the site scrolls through the same clock.
let lenis = null;
export const setLenis = (l) => { lenis = l; };
export const getLenis = () => lenis;

/** Scroll the page to y (px). Eased in full mode, a jump in hold or when asked. */
export const scrollToY = (y, { immediate = false, duration = 1.2 } = {}) => {
  const jump = immediate || isHold();
  if (!lenis) {
    window.scrollTo(0, y);
    return;
  }
  // Lenis clamps to the page height it last measured; measure again so a page that just grew is not cut short.
  lenis.resize();
  lenis.scrollTo(y, jump ? { immediate: true, force: true } : { duration, force: true });
};
