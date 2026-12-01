import { BadgeCheck, GraduationCap, Trophy } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { achievements, certifications, experiences, siteConfig } from '@/lib/data';

export default function Experience() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeading id="experience-title" label="Experience & education" description="Client work, hands-on learning, and the milestones along the way.">
          The <em>journey.</em>
        </SectionHeading>
        <ol className="timeline">
          {experiences.map((item) => (
            <li key={item.id} data-reveal>
              <span className="timeline-date">{item.duration}</span>
              <div>
                <h3>{item.role}</h3>
                <p className="timeline-place">{item.company}</p>
                <ul className="feature-list">{item.description.map((line) => <li key={line}>{line}</li>)}</ul>
              </div>
            </li>
          ))}
          <li data-reveal>
            <span className="timeline-date">{siteConfig.educationDates}</span>
            <div>
              <h3>{siteConfig.university}</h3>
              <p className="timeline-place">{siteConfig.degree}</p>
              <p><GraduationCap size={17} aria-hidden="true" /> {siteConfig.cgpa} CGPA · Bengaluru, India</p>
            </div>
          </li>
        </ol>
        <div className="credentials-layout">
          <div id="achievements" className="credentials" data-reveal>
            <h3><Trophy size={23} aria-hidden="true" /> Highlights</h3>
            <ul>{[...achievements].sort((a, b) => Number(b.date) - Number(a.date)).map((item) => (
              <li key={item.id}><span className="micro">{item.date}</span><h4>{item.title}</h4><p>{item.description}</p></li>
            ))}</ul>
          </div>
          <div id="certifications" className="credentials" data-reveal>
            <h3><BadgeCheck size={23} aria-hidden="true" /> Credentials</h3>
            <ul>{certifications.map((item) => (
              <li key={item.id}><span className="micro">{item.issuer} · {item.date}</span><h4>{item.credentialUrl ? <a href={item.credentialUrl}>{item.name}</a> : item.name}</h4></li>
            ))}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
