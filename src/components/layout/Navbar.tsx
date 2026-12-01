import { useEffect, useState } from 'react';
import { Command, Menu, X } from 'lucide-react';
import { navLinks, siteConfig } from '@/lib/data';
import Monogram from '@/components/ui/Monogram';

export default function Navbar({ onCommand }: { onCommand: () => void }) {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const sections = navLinks.map(({ href }) => document.querySelector(href));
    const update = () => {
      frame = 0;
      const index = sections.findLastIndex((section) =>
        section !== null && section.getBoundingClientRect().top <= window.innerHeight * 0.36,
      );
      setActive(navLinks[index]?.href ?? '');
      document.documentElement.style.setProperty('--page-progress', String(
        window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
      ));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <header className="floating-header">
      <nav className="main-nav" aria-label="Main navigation" onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          event.currentTarget.querySelector<HTMLButtonElement>('.nav-toggle')?.focus();
        }
      }}>
        <a className="brand" href="#top" aria-label={`${siteConfig.name} home`} onClick={() => setOpen(false)}>
          <Monogram />
        </a>
        <ul id="main-nav-links" className="nav-links" data-open={open}>
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a href={href} aria-current={active === href ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-controls">
          <button type="button" className="nav-command" onClick={() => { setOpen(false); onCommand(); }}
            aria-label="Open command palette" aria-keyshortcuts="Control+K Meta+K">
            <Command size={15} aria-hidden="true" /><span>K</span>
          </button>
          <button type="button" className="nav-toggle icon-button" aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open} aria-controls="main-nav-links" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <div className="page-progress" aria-hidden="true" />
    </header>
  );
}
