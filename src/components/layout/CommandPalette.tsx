import { useState } from 'react';
import { Command, Search } from 'lucide-react';
import { navLinks, siteConfig, socials } from '@/lib/data';
import Modal from '@/components/ui/Modal';

const commands = [
  ...navLinks.map(({ label, href }) => ({ label, href, group: 'Navigation' })),
  { label: 'Project archive', href: '#project-archive', group: 'Navigation' },
  { label: 'Achievements', href: '#achievements', group: 'Navigation' },
  { label: 'Certifications', href: '#certifications', group: 'Navigation' },
  { label: 'Résumé', href: siteConfig.resume, group: 'Document' },
  ...socials.map(({ label, url }) => ({ label, href: url, group: 'Profile' })),
  { label: 'Developer terminal', href: '#terminal', group: 'Interactive' },
];

export default function CommandPalette({ onClose, onTerminal }: { onClose: () => void; onTerminal: () => void }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const terms = normalize(query.trim()).split(/\s+/);
  const matches = commands.filter(({ label, group, href }) => {
    const searchable = normalize(`${label} ${group} ${href}`);
    return terms.every((term) => searchable.includes(term));
  });

  function select(event: React.MouseEvent<HTMLAnchorElement>) {
    const { hash } = event.currentTarget;
    if (hash === '#terminal') {
      event.preventDefault();
      onTerminal();
      return;
    }
    onClose();
    if (!hash) return;
    requestAnimationFrame(() => {
      const destination = document.getElementById(hash.slice(1));
      const heading = destination?.querySelector<HTMLElement>('h2, h3');
      if (!heading) return;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    });
  }

  return (
    <Modal label="Command palette" className="palette" onClose={onClose}>
      <label className="palette-search">
        <Search size={21} aria-hidden="true" />
        <input data-dialog-focus type="search" placeholder="Find projects, skills, or links…" aria-label="Search commands"
          role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="command-results"
          aria-activedescendant={matches[index] ? `command-${index}` : undefined}
          value={query} onChange={(event) => { setQuery(event.target.value); setIndex(0); }}
          onKeyDown={(event) => {
            if (matches.length === 0) return;
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              const direction = event.key === 'ArrowDown' ? 1 : -1;
              const next = (index + direction + matches.length) % matches.length;
              setIndex(next);
              document.getElementById(`command-${next}`)?.scrollIntoView({ block: 'nearest' });
            }
            if (event.key === 'Enter') {
              event.preventDefault();
              document.getElementById(`command-${index}`)?.click();
            }
          }} />
      </label>
      <ul id="command-results" className="palette-results" role="listbox" aria-label="Commands">
        {matches.map(({ label, href, group }, i) => (
          <li key={label} role="presentation">
            <a id={`command-${i}`} href={href} role="option" aria-selected={i === index}
              target={href.startsWith('https:') || href === siteConfig.resume ? '_blank' : undefined}
              rel="noreferrer" tabIndex={-1} onMouseEnter={() => setIndex(i)} onClick={select}>
              <span>{label}</span><small>{group}</small>
            </a>
          </li>
        ))}
      </ul>
      {!matches.length && <p className="palette-empty" role="status">No matching commands.</p>}
      <div className="palette-footer"><Command size={14} aria-hidden="true" /> Use arrow keys to navigate and Enter to select.</div>
    </Modal>
  );
}
