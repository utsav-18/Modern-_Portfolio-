import { useEffect, useRef, useState } from 'react';
import { Command, Menu, X } from 'lucide-react';
import { navLinks, siteConfig } from '@/lib/data';
import { focusSection } from '@/lib/navigation';
import Monogram from '@/components/ui/Monogram';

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

  useEffect(() => {
    let frame = 0;
    const sections = navLinks.map(({ href }) => document.querySelector(href));
    const desktop = matchMedia('(min-width: 761px)');
    const menu = mobileMenu.current;
    const resizeMenu = () => { if (desktop.matches) menu?.close(); };
    const update = () => {
      frame = 0;
      const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const atEnd = window.scrollY >= total - 2;
      const index = atEnd ? navLinks.length - 1 : sections.findLastIndex((section) =>
        section !== null && section.getBoundingClientRect().top <= window.innerHeight * 0.36,
      );
      setActive(navLinks[index]?.href ?? '');
      document.documentElement.style.setProperty('--page-progress', String(window.scrollY / total));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    desktop.addEventListener('change', resizeMenu);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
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
        data-lenis-prevent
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
      <div className="page-progress" aria-hidden="true" />
    </header>
  );
}
