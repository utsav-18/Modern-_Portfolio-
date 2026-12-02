import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';
import { TerminalSquare } from 'lucide-react';
import { education, experiences, projects, siteConfig, skills, socials } from '@/lib/data';
import Modal from '@/components/ui/Modal';

const commandNames = ['help', 'about', 'skills', 'projects', 'education', 'experience', 'github', 'contact', 'whoami', 'clear'];
const commands: Record<string, () => ReactNode> = {
  help: () => <><p>Available commands</p><p>{commandNames.join(' · ')}</p><p>Use ↑/↓ for history and Tab to complete a command.</p></>,
  about: () => siteConfig.bio.join(' '),
  skills: () => skills.map(({ name }) => name).join(', '),
  projects: () => <ul>{projects.map(({ id, title }) => <li key={id}>{title}</li>)}</ul>,
  education: () => <ul>{education.map((item) => (
    <li key={item.id}>{item.institution} · {item.program} · {item.duration} · {item.result} · {item.location}</li>
  ))}</ul>,
  experience: () => <ul>{experiences.map((item) => (
    <li key={item.id}>{item.company} · {item.role} · {item.duration}{item.status && ` · ${item.status}`}</li>
  ))}</ul>,
  github: () => socials.filter(({ icon }) => icon === 'github').map(({ url }) => <a key={url} href={url} target="_blank" rel="noreferrer">{url}</a>),
  contact: () => <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>,
  whoami: () => `${siteConfig.name} · ${siteConfig.role}`,
  coffee: () => '418: I’m a teapot.',
  'sudo make me a sandwich': () => 'A sandwich is outside this terminal’s skill set.',
};

interface Entry {
  id: number;
  input: string;
  response: ReactNode;
}

export default function Terminal({ onClose }: { onClose: () => void }) {
  const reduceMotion = useReducedMotion();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState('');
  const history = useRef<string[]>([]);
  const historyIndex = useRef<number | null>(null);
  const draft = useRef('');
  const sequence = useRef(0);
  const output = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight;
  }, [entries]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = value.trim();
    if (!input) return;
    const name = input.toLowerCase().replace(/\s+/g, ' ');
    history.current = [...history.current, input].slice(-50);
    historyIndex.current = null;
    draft.current = '';
    setValue('');
    if (name === 'clear') {
      setEntries([]);
      return;
    }
    const response = Object.hasOwn(commands, name) ? commands[name]() : 'Unknown command. Type help for the command list.';
    const entry = { id: sequence.current++, input, response };
    setEntries((previous) => [...previous, entry].slice(-50));
  }

  function keyboard(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Tab' && !event.shiftKey && value.trim()) {
      const prefix = value.trim().toLowerCase();
      const matches = commandNames.filter((name) => name.startsWith(prefix));
      if (matches.length === 1 && matches[0] !== prefix) {
        event.preventDefault();
        setValue(matches[0]);
      }
    }
    if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && history.current.length) {
      if (event.key === 'ArrowDown' && historyIndex.current === null) return;
      event.preventDefault();
      if (historyIndex.current === null) draft.current = value;
      const step = event.key === 'ArrowUp' ? -1 : 1;
      const next = Math.max(0, (historyIndex.current ?? history.current.length) + step);
      historyIndex.current = next < history.current.length ? next : null;
      setValue(historyIndex.current === null ? draft.current : history.current[next]);
    }
  }

  return (
    <Modal label="Developer terminal" className="terminal-dialog" onClose={onClose}>
      <LazyMotion features={domAnimation}>
        <m.div className="terminal-body" initial={reduceMotion ? false : { opacity: 0.9 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }}>
          <header><TerminalSquare size={20} aria-hidden="true" /><h2>Developer terminal</h2></header>
          <div className="terminal-output" ref={output} role="log" aria-label="Terminal output" tabIndex={0}>
            <p>Type <button className="inline-command" type="button" onClick={() => {
              setValue('help');
              document.getElementById('terminal-input')?.focus();
            }}>help</button> to explore Utsav’s portfolio.</p>
            {entries.map((entry) => (
              <div className="terminal-entry" key={entry.id}>
                <p className="terminal-command">&gt; {entry.input}</p><div>{entry.response}</div>
              </div>
            ))}
          </div>
          <form className="terminal-form" onSubmit={submit}>
            <span aria-hidden="true">$</span>
            <input data-dialog-focus id="terminal-input" aria-label="Terminal command" value={value}
              onChange={(event) => { setValue(event.target.value); historyIndex.current = null; }}
              onKeyDown={keyboard} maxLength={160} autoComplete="off" autoCapitalize="off" spellCheck={false} enterKeyHint="go" />
            <button className="button button-primary" type="submit">Run</button>
          </form>
        </m.div>
      </LazyMotion>
    </Modal>
  );
}
