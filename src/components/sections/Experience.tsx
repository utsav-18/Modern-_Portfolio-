import { BadgeCheck, GraduationCap, Trophy } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { achievements, certifications, education, experiences, latestMilestone } from '@/lib/data';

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
        <div className="credentials-layout">
          <div id="achievements" className="credentials">
            <h3><Trophy size={23} aria-hidden="true" /> Highlights</h3>
            <ul>{achievements.map((item) => (
              <li key={item.id} className={item.highlight ? 'credential-highlight' : undefined} data-reveal>
                {item.date && <span className="micro">{item.date}</span>}
                <h4>{item.title}</h4><p>{item.description}</p>
              </li>
            ))}</ul>
          </div>
          <div id="certifications" className="credentials">
            <h3><BadgeCheck size={23} aria-hidden="true" /> Credentials</h3>
            <ul>{certifications.map((item) => (
              <li key={item.id} data-reveal><span className="micro">{item.issuer}</span><h4>{item.credentialUrl ? <a href={item.credentialUrl}>{item.name}</a> : item.name}</h4></li>
            ))}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
