import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Cloud, Code2, Cpu, GraduationCap, Server, Sparkles } from 'lucide-react';
import { education, siteConfig } from '@/lib/data';
import { SectionLabel } from '@/components/ui/SectionHeading';

const layers = [
  {
    id: 'frontend',
    icon: Code2,
    label: 'Frontend Craft',
    detail: 'React · TypeScript · Tailwind',
    note: 'Accessible interfaces, responsive layouts, and fluid motion.',
    badge: 'UI',
  },
  {
    id: 'backend',
    icon: Server,
    label: 'Backend & APIs',
    detail: 'Node.js · Express · Flask',
    note: 'RESTful services, MongoDB & SQL data modeling, payments.',
    badge: 'API',
  },
  {
    id: 'cloud',
    icon: Cloud,
    label: 'Cloud & Systems',
    detail: 'AWS · Azure · Docker',
    note: 'Scalable cloud architecture, Linux tooling, and deployment.',
    badge: 'OPS',
  },
] as const;

export default function About() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % layers.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [paused]);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    stage.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    stage.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }

  const current = layers[active];
  const ActiveIcon = current.icon;

  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="shell about-layout">
        <div
          ref={stageRef}
          className="about-stage"
          data-reveal="image"
          data-active-layer={current.id}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          <div className="about-grid-bg" aria-hidden="true" />
          <div className="about-spotlight" aria-hidden="true" />

          <div className="about-stage-bar" aria-hidden="true">
            <span className="about-stage-tag"><Sparkles size={13} /> Architecture</span>
            <span className="about-stage-status"><i /> {current.badge} · Active</span>
          </div>

          <div className="about-orbit-field" aria-hidden="true">
            <span className="about-aura" />
            <span className="about-ring about-ring-outer">
              <span className="about-orbit-badge about-orbit-badge-a"><Code2 size={13} /></span>
            </span>
            <span className="about-ring about-ring-mid">
              <span className="about-orbit-badge about-orbit-badge-b"><Server size={12} /></span>
            </span>
            <span className="about-ring about-ring-inner">
              <i className="about-node" />
            </span>
            <span className="about-ping" />
            <span className="about-ping about-ping-delayed" />
            <div className="about-core">
              <Cpu size={26} />
            </div>
          </div>

          <div className="about-telemetry" aria-live="polite">
            <span className="about-telemetry-icon" aria-hidden="true"><ActiveIcon size={16} /></span>
            <div>
              <strong>{current.label}</strong>
              <p>{current.note}</p>
            </div>
          </div>

          <ul className="about-stack-pills" aria-label="Core engineering areas">
            {layers.map(({ id, icon: Icon, label, detail }, index) => {
              const isSelected = index === active;
              return (
                <li key={id} style={{ '--pill-index': index } as CSSProperties}>
                  <button
                    type="button"
                    className="about-pill-button"
                    aria-pressed={isSelected}
                    onClick={() => { setActive(index); setPaused(true); }}
                    onMouseEnter={() => setActive(index)}
                  >
                    <span className="about-pill-icon" aria-hidden="true"><Icon size={16} /></span>
                    <span className="about-pill-copy">
                      <strong>{label}</strong>
                      <small>{detail}</small>
                    </span>
                    <span className="about-pill-dot" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="about-copy" data-reveal>
          <SectionLabel>About me</SectionLabel>
          <h2 id="about-title">I care how<br className="desktop-break" /> things <em>work.</em></h2>
          {siteConfig.bio.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? 'about-lead' : undefined} style={{ '--bio-index': index } as CSSProperties}>
              {paragraph}
            </p>
          ))}
          <div className="education-stamp">
            <GraduationCap size={25} aria-hidden="true" />
            <div><strong>{education[0].institution}</strong><span>{education[0].program}</span></div>
            <span className="education-result-badge">{education[0].result}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
