import type { CSSProperties } from 'react';
import { Cloud, Code2, Cpu, GraduationCap, Server } from 'lucide-react';
import { education, siteConfig } from '@/lib/data';
import { SectionLabel } from '@/components/ui/SectionHeading';

const layers = [
  { icon: Code2, label: 'Frontend', detail: 'React · TypeScript' },
  { icon: Server, label: 'Backend', detail: 'Node · Flask · APIs' },
  { icon: Cloud, label: 'Cloud', detail: 'AWS · Azure · Docker' },
] as const;

export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="shell about-layout">
        <div className="about-stage" data-reveal="image" aria-hidden="true">
          <div className="about-grid-bg" />
          <div className="about-orbit-field">
            <span className="about-ring about-ring-outer"><i className="about-node" /></span>
            <span className="about-ring about-ring-mid"><i className="about-node" /></span>
            <span className="about-ring about-ring-inner" />
            <span className="about-ping" />
            <div className="about-core">
              <Cpu size={28} />
            </div>
          </div>
          <ul className="about-stack-pills">
            {layers.map(({ icon: Icon, label, detail }, index) => (
              <li key={label} style={{ '--pill-index': index } as CSSProperties}>
                <span className="about-pill-icon"><Icon size={16} /></span>
                <span>
                  <strong>{label}</strong>
                  <small>{detail}</small>
                </span>
                <span className="about-pill-dot" />
              </li>
            ))}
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
            <span>{education[0].result}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
