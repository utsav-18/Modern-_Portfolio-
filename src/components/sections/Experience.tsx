import type { CSSProperties } from 'react';
import { Award, BadgeCheck, Briefcase, Cloud, Code2, Cpu, Database, GraduationCap, Layers, Sparkles, Trophy } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { achievements, certifications, education, experiences, latestMilestone } from '@/lib/data';

function achievementMeta(id: string) {
  switch (id) {
    case 'microsoft-ai': return { icon: Trophy, metric: '3rd', tag: 'Hackathon Award' };
    case 'leetcode': return { icon: Code2, metric: '180+', tag: 'DSA Practice' };
    case 'hackarena': return { icon: Award, tag: 'Zonal Shortlist' };
    case 'sih-selection': return { icon: Award, tag: 'National Hackathon' };
    case 'ibm-workshop': return { icon: Sparkles, tag: 'AI Workshop' };
    case 'ibm-internship': return { icon: Briefcase, tag: 'Internship' };
    case 'freelance-delivered': return { icon: Layers, tag: 'Client Delivery' };
    default: return { icon: Cpu, tag: 'Showcase' };
  }
}

function certificationIcon(id: string) {
  if (id === 'azure' || id === 'oci' || id === 'infosys-cloud') return Cloud;
  if (id === 'nptel-ml') return Sparkles;
  if (id === 'nptel-dbms') return Database;
  return Code2;
}

export default function Experience() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeading id="experience-title" label="Experience & education" description="Client work, hands-on learning, and the milestones along the way.">
          The <em>journey.</em>
        </SectionHeading>
        <ol className="timeline" aria-label="Professional experience">
          {experiences.map((item) => (
            <li key={item.id} id={item.id} className={item.id === latestMilestone.id ? 'timeline-milestone' : undefined} data-reveal>
              <span className="timeline-date">{item.duration}</span>
              <div>
                <div className="timeline-heading">
                  <h3>{item.role}</h3>
                  {item.status && <span className="timeline-status">{item.status}</span>}
                </div>
                <p className="timeline-place">{item.company} <span>· {item.location}</span></p>
                <ul className="feature-list">{item.description.map((line) => <li key={line}>{line}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
        <section className="education-track" id="education" aria-labelledby="education-title">
          <h3 id="education-title"><GraduationCap size={24} aria-hidden="true" /> Education</h3>
          <ol className="timeline">
            {education.map((item) => (
              <li key={item.id} data-reveal>
                <span className="timeline-date">{item.duration}</span>
                <div>
                  <h4>{item.institution}</h4>
                  <p className="timeline-place">{item.program}</p>
                  <p className="education-result">{item.result} · {item.location}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="credentials-stack">
          <section id="achievements" className="credentials-block" aria-labelledby="achievements-title">
            <div className="credentials-head">
              <h3 id="achievements-title"><Trophy size={22} aria-hidden="true" /> Highlights</h3>
              <span className="credentials-count">{String(achievements.length).padStart(2, '0')} milestones</span>
            </div>
            <ul className="highlights-grid" data-reveal>
              {achievements.map((item, index) => {
                const { icon: Icon, metric, tag } = achievementMeta(item.id);
                return (
                  <li
                    key={item.id}
                    className={item.highlight ? 'highlight-card highlight-featured' : 'highlight-card'}
                    style={{ '--item-index': index } as CSSProperties}
                  >
                    <div className="highlight-top">
                      <span className="highlight-icon" aria-hidden="true"><Icon size={18} /></span>
                      <span className="highlight-tag">{tag}</span>
                      {item.date && <span className="highlight-date">{item.date}</span>}
                    </div>
                    {metric && <span className="highlight-metric">{metric}</span>}
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="certifications" className="credentials-block" aria-labelledby="certifications-title">
            <div className="credentials-head">
              <h3 id="certifications-title"><BadgeCheck size={22} aria-hidden="true" /> Credentials</h3>
              <span className="credentials-count">{String(certifications.length).padStart(2, '0')} verified</span>
            </div>
            <ul className="cert-grid" data-reveal>
              {certifications.map((item, index) => {
                const Icon = certificationIcon(item.id);
                const hasTopBadge = item.name.includes('(Top 5%)');
                const cleanName = hasTopBadge ? item.name.replace(' (Top 5%)', '') : item.name;
                return (
                  <li
                    key={item.id}
                    className="cert-card"
                    style={{ '--item-index': index } as CSSProperties}
                  >
                    <div className="cert-top">
                      <span className="cert-icon" aria-hidden="true"><Icon size={17} /></span>
                      <span className="cert-issuer">{item.issuer}</span>
                      {hasTopBadge && <span className="cert-distinction">Top 5%</span>}
                    </div>
                    <h4>{item.credentialUrl ? <a href={item.credentialUrl}>{cleanName}</a> : cleanName}</h4>
                    <span className="cert-verified"><BadgeCheck size={13} aria-hidden="true" /> Certified</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
