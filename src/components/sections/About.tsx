import { GraduationCap, MapPin } from 'lucide-react';
import { education, siteConfig } from '@/lib/data';
import { SectionLabel } from '@/components/ui/SectionHeading';

export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="shell about-layout">
        <figure className="about-portrait" data-reveal="image">
          <img src="/New_Profile.jpg" alt="Portrait of Utsav Raj" width="2120" height="2120" loading="lazy" decoding="async" />
          <figcaption><span>{siteConfig.name}</span><span><MapPin size={14} aria-hidden="true" /> {siteConfig.location}</span></figcaption>
        </figure>
        <div className="about-copy" data-reveal>
          <SectionLabel>About me</SectionLabel>
          <h2 id="about-title">I care how<br className="desktop-break" /> things <em>work.</em></h2>
          {siteConfig.bio.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? 'about-lead' : undefined}>{paragraph}</p>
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
