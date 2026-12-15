import { useEffect, useRef, useState } from 'react';
import { Command, Menu, X } from 'lucide-react';
import { navLinks, siteConfig } from '@/lib/data';
import { focusSection } from '@/lib/navigation';
import { requestScrollFrame, subscribeToScrollFrame } from '@/lib/scroll-frame';
import Monogram from '@/components/ui/Monogram';
import ThemeToggle from '@/components/ui/ThemeToggle';

function NavigationLinks({ active, onNavigate }: { active: string; onNavigate?: (href: string) => void }) {
  return navLinks.map(({ label, href }) => (
    <li key={href}>
      <a href={href} aria-current={active === href ? 'location' : undefined} onClick={() => onNavigate?.(href)}>{label}</a>
    </li>
  ));
}

export default function Navbar({ onCommand }: { onCommand: () => void }) {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const mobileMenu = useRef<HTMLDialogElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = navLinks.map(({ href }) => document.querySelector(href));
    const desktop = matchMedia('(min-width: 761px)');
    const menu = mobileMenu.current;
    const resizeMenu = () => { if (desktop.matches) menu?.close(); };
    let layoutChanged = true;
    let pageHeight = 0;
    let sectionTops: number[] = [];
    let previous = '';
    const measure = () => {
      layoutChanged = true;
      requestScrollFrame();
    };
    const unsubscribe = subscribeToScrollFrame((scrollTop, viewportHeight) => {
      if (layoutChanged) {
        sectionTops = sections.map((section) => section ? section.getBoundingClientRect().top + scrollTop : Infinity);
        pageHeight = document.documentElement.scrollHeight;
        layoutChanged = false;
      }
      const total = Math.max(1, pageHeight - viewportHeight);
      const index = scrollTop >= total - 2 ? navLinks.length - 1 : sectionTops.findLastIndex((top) => top <= scrollTop + viewportHeight * .36);
      const href = navLinks[index]?.href ?? '';
      if (href !== previous) {
        previous = href;
        setActive(href);
      }
      progress.current?.style.setProperty('--page-progress', String(Math.min(1, scrollTop / total)));
    });
    window.addEventListener('resize', measure);
    desktop.addEventListener('change', resizeMenu);
    const observer = 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
    observer?.observe(document.body);
    return () => {
      unsubscribe();
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      desktop.removeEventListener('change', resizeMenu);
    };
  }, []);

  function showMenu() {
    const menu = mobileMenu.current;
    if (!menu || menu.open) return;
    menu.showModal();
    setOpen(true);
  }

  function closeMenu() {
    mobileMenu.current?.close();
    setOpen(false);
  }

  function navigate(href: string) {
    closeMenu();
    focusSection(href);
  }

  return (
    <header className="floating-header">
      <nav className="main-nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label={`${siteConfig.name} home`}>
          <Monogram />
        </a>
        <ul className="nav-links">
          <NavigationLinks active={active} />
        </ul>
        <div className="nav-controls">
          <ThemeToggle />
          <button type="button" className="nav-command" onClick={onCommand}
            aria-label="Open command palette" aria-keyshortcuts="Control+K Meta+K">
            <Command size={15} aria-hidden="true" /><span>K</span>
          </button>
          <button type="button" className="nav-toggle icon-button" aria-label="Open navigation"
            aria-expanded={open} aria-haspopup="dialog" aria-controls="mobile-navigation" onClick={showMenu}>
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </nav>
      <dialog ref={mobileMenu} className="mobile-nav-panel" id="mobile-navigation" aria-labelledby="mobile-navigation-title"
        onClose={(event) => { if (!event.currentTarget.open) setOpen(false); }}
        onCancel={(event) => { event.preventDefault(); closeMenu(); }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeMenu();
        }}
      >
        <div className="mobile-nav-heading">
          <h2 id="mobile-navigation-title">Menu</h2>
          <button className="icon-button" type="button" onClick={closeMenu} aria-label="Close navigation">
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          <ul className="mobile-nav-links"><NavigationLinks active={active} onNavigate={navigate} /></ul>
        </nav>
        <button className="mobile-nav-command" type="button" onClick={() => { closeMenu(); onCommand(); }}
          aria-keyshortcuts="Control+K Meta+K">
          <Command size={17} aria-hidden="true" /> Command palette
        </button>
      </dialog>
      <div ref={progress} className="page-progress" aria-hidden="true" />
    </header>
  );
}
