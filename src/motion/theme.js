// Light/dark theme with a circular reveal from wherever the switch was
// pressed. Falls back to an instant swap where View Transitions aren't
// supported or motion is reduced.
const KEY = 'zoe:theme';

export const getTheme = () => document.documentElement.getAttribute('data-theme') || 'light';

function apply(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* private mode */
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a1120' : '#eceef1');
  window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
}

export function toggleTheme(origin) {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduced) {
    apply(next);
    return next;
  }
  const x = origin?.x ?? window.innerWidth - 60;
  const y = origin?.y ?? 32;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const t = document.startViewTransition(() => apply(next));
  t.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
  return next;
}

// Follow the OS setting until the person picks one themselves.
export function watchSystemTheme() {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', (e) => {
    let chosen = null;
    try {
      chosen = localStorage.getItem(KEY);
    } catch {
      /* ignore */
    }
    if (!chosen) apply(e.matches ? 'dark' : 'light');
  });
}
