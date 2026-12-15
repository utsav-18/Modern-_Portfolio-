import { useEffect, useState, type MouseEvent } from 'react';

type Theme = 'dark' | 'light';

const storageKey = 'portfolio-theme';
const themeColors: Record<Theme, string> = {
  dark: '#09080e',
  light: '#f8f6fc',
};

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === 'light') root.dataset.theme = 'light';
  else delete root.dataset.theme;
  try {
    localStorage.setItem(storageKey, theme);
  } catch { /* Storage may be blocked in restricted browsing modes. */ }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme]);
}

function buildWaterWaveFrames(cx: number, width: number, height: number) {
  const steps = 20;
  const cols = 28;
  const bx = width ? cx / width : 0.85;
  const topY = (-height * 0.15).toFixed(1);
  const clipFrames: string[] = [];
  const crestFrames: string[] = [];

  for (let step = 0; step <= steps; step++) {
    const s = step / steps;
    const pour = 1 - Math.pow(1 - s, 1.85);
    const envelope = Math.sin(Math.PI * s);
    const amp = height * 0.055 * envelope;
    const base = -height * 0.06 + height * 1.2 * pour;
    const points: string[] = [`0px ${topY}px`];

    for (let i = 0; i <= cols; i++) {
      const nx = i / cols;
      const x = (nx * width).toFixed(1);
      const bulge = height * 0.14 * envelope * Math.exp(-Math.pow((nx - bx) / 0.36, 2));
      const ripple = Math.sin(nx * Math.PI * 3.4 - s * 8.5) * 0.65 + Math.cos(nx * Math.PI * 6.1 + s * 5.4) * 0.35;
      const y = (base + bulge + amp * ripple).toFixed(1);
      points.push(`${x}px ${y}px`);
    }

    points.push(`${width.toFixed(1)}px ${topY}px`);
    clipFrames.push(`polygon(${points.join(', ')})`);

    const crestX = (-width * 0.28 * (1 - s)).toFixed(1);
    const crestY = (base - 110).toFixed(1);
    crestFrames.push(`translate3d(${crestX}px, ${crestY}px, 0)`);
  }

  return { clipFrames, crestFrames };
}

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== storageKey) return;
      const next: Theme = event.newValue === 'light' ? 'light' : 'dark';
      applyTheme(next);
      setTheme(next);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void>; finished: Promise<void> };
    };

    if (reduced || typeof doc.startViewTransition !== 'function') {
      applyTheme(next);
      setTheme(next);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX ? event.clientX : rect.left + rect.width / 2;
    const width = innerWidth;
    const height = innerHeight;

    const root = document.documentElement;
    root.dataset.themeTransition = '';
    const transition = doc.startViewTransition(() => {
      root.dataset.themeFlow = '';
      applyTheme(next);
      setTheme(next);
    });

    const cleanup = () => {
      delete root.dataset.themeTransition;
      delete root.dataset.themeFlow;
    };

    void transition.ready.then(() => {
      const { clipFrames, crestFrames } = buildWaterWaveFrames(x, width, height);
      root.animate(
        { clipPath: clipFrames },
        { duration: 1450, easing: 'linear', pseudoElement: '::view-transition-new(root)' },
      );
      root.animate(
        { transform: crestFrames },
        { duration: 1450, easing: 'linear', pseudoElement: '::view-transition-new(water-crest)' },
      );
    }, cleanup);

    void transition.finished.finally(cleanup);
  }

  const isLight = theme === 'light';

  return (
    <button
      type="button"
      className={compact ? 'theme-toggle theme-toggle-compact' : 'theme-toggle'}
      data-state={theme}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      aria-pressed={isLight}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={toggle}
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <svg className="theme-toggle-liquid" viewBox="0 0 120 36" preserveAspectRatio="none">
          <path d="M0 16 Q 15 10 30 16 T 60 16 T 90 16 T 120 16 L 120 36 L 0 36 Z" fill="currentColor" />
        </svg>
        <span className="theme-toggle-stars">
          <i />
          <i />
          <i />
        </span>
        <span className="theme-toggle-clouds">
          <i />
          <i />
        </span>
        <span className="theme-toggle-thumb">
          <svg className="theme-toggle-celestial" viewBox="0 0 24 24" fill="none">
            <g className="celestial-rays" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <line x1="12" y1="2.2" x2="12" y2="4.2" />
              <line x1="12" y1="19.8" x2="12" y2="21.8" />
              <line x1="2.2" y1="12" x2="4.2" y2="12" />
              <line x1="19.8" y1="12" x2="21.8" y2="12" />
              <line x1="5.07" y1="5.07" x2="6.49" y2="6.49" />
              <line x1="17.51" y1="17.51" x2="18.93" y2="18.93" />
              <line x1="5.07" y1="18.93" x2="6.49" y2="17.51" />
              <line x1="17.51" y1="6.49" x2="18.93" y2="5.07" />
            </g>
            <circle className="celestial-sun" cx="12" cy="12" r="4.6" fill="currentColor" />
            <path
              className="celestial-moon"
              d="M19.5 13.8A7.5 7.5 0 0 1 10.2 4.5a7.5 7.5 0 1 0 9.3 9.3Z"
              fill="currentColor"
            />
          </svg>
        </span>
      </span>
      {compact && <span className="theme-toggle-label">{isLight ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  );
}
