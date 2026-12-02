import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import LoadingScreen from '@/components/layout/LoadingScreen';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CommandPalette from '@/components/layout/CommandPalette';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Dashboard from '@/components/sections/Dashboard';
import Contact from '@/components/sections/Contact';

const Terminal = lazy(() => import('@/components/sections/Terminal'));

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const [panel, setPanel] = useState<'commands' | 'terminal' | null>(null);
  const openTerminal = () => setPanel('terminal');

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const desktop = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');
    const scrollTarget = () => {
      const hash = window.location.hash.slice(1);
      if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
    };
    if (window.location.hash) scrollTarget();

    let dispose: (() => void) | undefined;
    let destroyed = false;
    let requested = false;
    const loadMotion = () => {
      if (!motion.matches || !desktop.matches || requested) return;
      requested = true;
      void import('@/lib/animations').then(({ startMotion }) => {
        if (!destroyed) dispose = startMotion(container);
      }).catch(() => {
        requested = false;
      });
    };
    const observe = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        if (motion.matches && boundingClientRect.top > window.innerHeight * 0.38) target.classList.add('is-revealed');
        observer.unobserve(target);
      }
    };
    const observer = new IntersectionObserver(observe, { threshold: 0.13 });
    container.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        // Keep the current native modal, including project case studies, on top.
        const dialog = document.querySelector<HTMLDialogElement>('dialog[open]');
        if (dialog?.classList.contains('mobile-nav-panel')) dialog.close();
        else if (dialog && !dialog.classList.contains('palette')) return;
        event.preventDefault();
        setPanel((current) => current === 'commands' ? null : 'commands');
      }
    };
    window.addEventListener('keydown', handleShortcut);
    desktop.addEventListener('change', loadMotion);
    motion.addEventListener('change', loadMotion);
    // Load decorative desktop motion only after the site's critical assets settle.
    if (document.readyState === 'complete') loadMotion();
    else window.addEventListener('load', loadMotion, { once: true });

    return () => {
      destroyed = true;
      dispose?.();
      observer.disconnect();
      desktop.removeEventListener('change', loadMotion);
      motion.removeEventListener('change', loadMotion);
      window.removeEventListener('load', loadMotion);
      window.removeEventListener('keydown', handleShortcut);
    };
  }, []);

  return (
    <div ref={root} className="site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <LoadingScreen />
      <Navbar onCommand={() => setPanel('commands')} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Dashboard onTerminal={openTerminal} />
        <Experience />
        <Contact />
      </main>
      <Footer />
      {panel === 'commands' && <CommandPalette onClose={() => setPanel(null)} onTerminal={openTerminal} />}
      {panel === 'terminal' && (
        <Suspense fallback={<span className="feature-loading" role="status">Opening terminal…</span>}>
          <Terminal onClose={() => setPanel(null)} />
        </Suspense>
      )}
    </div>
  );
}
