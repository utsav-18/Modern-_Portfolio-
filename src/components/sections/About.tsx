import type { CSSProperties } from 'react';
import { Cloud, Code2, Cpu, GraduationCap, MapPin } from 'lucide-react';
import { education, siteConfig } from '@/lib/data';
import { SectionLabel } from '@/components/ui/SectionHeading';

const pillars = [
  {
    icon: Code2,
    title: 'Full-Stack Engineering',
    summary: 'End-to-end web applications, REST APIs, and responsive interfaces with React, Node.js, and Flask.',
  },
  {
    icon: Cloud,
    title: 'Cloud & Infrastructure',
    summary: 'Hands-on experience across Microsoft Azure, Oracle Cloud, AWS, and containerized workflows.',
  },
  {
    icon: Cpu,
    title: 'Core CS & Applied AI',
    summary: 'Grounded in DSA, OOP, DBMS, and OS, with practical machine learning and LLM integrations.',
  },
] as const;

export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="shell about-layout">
        <aside className="about-card" data-reveal aria-label="Engineering focus">
          <div className="about-card-head">
            <span className="micro">Core focus</span>
            <span className="about-location"><MapPin size={13} aria-hidden="true" /> {siteConfig.location}</span>
          </div>
          <ul className="about-pillars">
            {pillars.map(({ icon: Icon, title, summary }, index) => (
              <li key={title} style={{ '--pillar-index': index } as CSSProperties}>
                <span className="about-pillar-icon" aria-hidden="true"><Icon size={17} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>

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
