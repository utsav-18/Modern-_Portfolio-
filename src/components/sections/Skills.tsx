import { useState, type CSSProperties } from 'react';
import { Braces, Cloud, Code2, Database, Cpu, Layers3, Sparkles, Wrench } from 'lucide-react';
import { skills } from '@/lib/data';
import type { Skill } from '@/types';
import SectionHeading from '@/components/ui/SectionHeading';

const categories = [
  { name: 'Frontend', icon: Layers3, description: 'Responsive interfaces and accessible web experiences.' },
  { name: 'Backend', icon: Braces, description: 'Application servers, integrations, and REST APIs.' },
  { name: 'Cloud', icon: Cloud, description: 'Azure and Oracle Cloud foundations, with AWS in progress.' },
  { name: 'Database', icon: Database, description: 'Relational and document storage for web applications.' },
  { name: 'Core CS', icon: Cpu, description: 'Computer science fundamentals for designing, debugging, and maintaining software.' },
  { name: 'Languages', icon: Code2, description: 'Languages for application development, data, and problem solving.' },
  { name: 'AI', icon: Sparkles, description: 'Machine learning and generative AI for practical applications.' },
  { name: 'Tools', icon: Wrench, description: 'Version control, containerization, and payment and mapping integrations.' },
] satisfies { name: Skill['category']; icon: typeof Cloud; description: string }[];

export default function Skills() {
  const [active, setActive] = useState<Skill['category']>('Frontend');
  const category = categories.find(({ name }) => name === active) ?? categories[0];
  const Icon = category.icon;
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeading label="Technical toolkit" id="skills-title" description="The languages, frameworks, and tools I use to take applications from interface to infrastructure.">
          The <em>stack.</em>
        </SectionHeading>
        <div className="skill-console" data-reveal>
          <div className="skill-menu" role="group" aria-label="Filter technologies by category">
            {categories.map(({ name, icon: CategoryIcon }) => (
              <button key={name} type="button" onClick={() => setActive(name)} aria-pressed={active === name} aria-controls="skill-panel">
                <CategoryIcon size={19} aria-hidden="true" /> {name === 'AI' ? 'AI & ML' : name}
              </button>
            ))}
          </div>
          <div className="skill-panel" id="skill-panel" aria-live="polite">
            <div className="skill-orbits" aria-hidden="true"><i /><i /><i /><Icon size={72} strokeWidth={0.9} /></div>
            <div className="skill-detail" key={active}>
              <p className="micro">Technology stack</p>
              <h3>{active === 'AI' ? 'AI & machine learning' : active === 'Core CS' ? 'Core Computer Science' : active}</h3>
              <p>{category.description}</p>
              <ul className="skill-list">
                {skills.filter(({ category }) => category === active).map(({ name }, index) => (
                  <li key={name} style={{ '--skill-index': index } as CSSProperties}><Icon size={16} aria-hidden="true" />{name}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
