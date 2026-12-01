import { GraduationCap, MapPin } from 'lucide-react';
import { siteConfig } from '@/lib/data';
import { SectionLabel } from '@/components/ui/SectionHeading';

export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="shell about-layout">
        <figure className="about-portrait" data-reveal="image">
          <img src="/portrait.webp" alt="Portrait of Utsav Raj" width="560" height="820" loading="lazy" decoding="async" />
          <figcaption><span>{siteConfig.name}</span><span><MapPin size={14} aria-hidden="true" /> {siteConfig.location}</span></figcaption>
        </figure>
        <div className="about-copy" data-reveal>
          <SectionLabel>About me</SectionLabel>
          <h2 id="about-title">I care how<br className="desktop-break" /> things <em>work.</em></h2>
          <p className="about-lead">I’m Utsav, a freelance full-stack developer and an IT student specializing in Cloud Computing at Alliance University.</p>
          <p>I’ve built websites and applications for healthcare, education, sports, and industrial clients using the MERN stack and Flask. I pay attention to what makes a site practical to use, from an accessible booking flow to an API that’s easy to maintain.</p>
          <p>I’m currently exploring AWS and applied AI, and I’m looking to contribute to teams building dependable web and cloud products.</p>
          <div className="education-stamp">
            <GraduationCap size={25} aria-hidden="true" />
            <div><strong>{siteConfig.university}</strong><span>{siteConfig.degree}</span></div>
            <span>{siteConfig.cgpa} CGPA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
