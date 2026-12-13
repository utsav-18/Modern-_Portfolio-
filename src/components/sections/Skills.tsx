import { useState, type CSSProperties } from 'react';
import { Braces, Cloud, Code2, Cpu, Database, Layers3, Sparkles, Wrench } from 'lucide-react';
import { skills } from '@/lib/data';
import type { Skill } from '@/types';
import SectionHeading from '@/components/ui/SectionHeading';

const categories = [
  { name: 'Frontend', title: 'Frontend', icon: Layers3, description: 'Responsive interfaces and accessible web experiences.' },
  { name: 'Backend', title: 'Backend & APIs', icon: Braces, description: 'Application servers, integrations, and REST APIs.' },
  { name: 'Cloud', title: 'Cloud', icon: Cloud, description: 'Azure and Oracle Cloud foundations, with AWS in progress.' },
  { name: 'Database', title: 'Database', icon: Database, description: 'Relational and document storage for web applications.' },
  { name: 'Core CS', title: 'Core Computer Science', icon: Cpu, description: 'Computer science fundamentals for designing, debugging, and maintaining software.' },
  { name: 'Languages', title: 'Languages', icon: Code2, description: 'Languages for application development, data, and problem solving.' },
  { name: 'AI', title: 'AI & Machine Learning', icon: Sparkles, description: 'Machine learning and generative AI for practical applications.' },
  { name: 'Tools', title: 'Tooling & Integrations', icon: Wrench, description: 'Version control, containerization, and payment and mapping integrations.' },
] satisfies { name: Skill['category']; title: string; icon: typeof Cloud; description: string }[];

export default function Skills() {
  const [active, setActive] = useState<'All' | Skill['category']>('All');
  const visible = active === 'All' ? categories : categories.filter(({ name }) => name === active);

  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeading label="Technical toolkit" id="skills-title" description="The languages, frameworks, and tools I use to take applications from interface to infrastructure.">
          The <em>stack.</em>
        </SectionHeading>

        <div className="stack-toolbar" role="group" aria-label="Filter technologies by category">
          <button
            type="button"
            className="stack-tab"
            aria-pressed={active === 'All'}
            onClick={() => setActive('All')}
          >
            All <span className="stack-tab-count">{skills.length}</span>
          </button>
          {categories.map(({ name }) => (
            <button
              key={name}
              type="button"
              className="stack-tab"
              aria-pressed={active === name}
              onClick={() => setActive(name)}
            >
              {name === 'AI' ? 'AI & ML' : name}
            </button>
          ))}
        </div>

        <div
          className="stack-matrix"
          data-reveal
          data-filtered={active !== 'All' ? '' : undefined}
          aria-live="polite"
        >
          {visible.map(({ name, title, icon: Icon, description }, cardIndex) => {
            const items = skills.filter((skill) => skill.category === name);
            return (
              <article
                key={`${active}-${name}`}
                className="stack-card"
                style={{ '--card-index': cardIndex } as CSSProperties}
              >
                <header className="stack-card-head">
                  <span className="stack-card-icon" aria-hidden="true"><Icon size={18} /></span>
                  <div className="stack-card-titles">
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <span className="stack-card-count">{String(items.length).padStart(2, '0')}</span>
                </header>
                <ul className="stack-chips">
                  {items.map((skill, chipIndex) => (
                    <li key={skill.name} style={{ '--chip-index': chipIndex } as CSSProperties}>
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
