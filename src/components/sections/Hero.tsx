import { ArrowDown, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/icons';
import { siteConfig, socials } from '@/lib/data';

const profiles = socials.filter(({ icon }) => icon === 'github' || icon === 'linkedin');

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          {siteConfig.available && <p className="hero-availability"><span aria-hidden="true" /> Open to opportunities</p>}
          <h1 id="hero-title">{siteConfig.name}</h1>
          <p className="hero-role">{siteConfig.role}</p>
          <p className="hero-introduction">{siteConfig.tagline}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View my work</a>
            <a className="button button-secondary" href="#contact">Let’s connect</a>
          </div>

          <ul className="hero-links" aria-label="Professional links">
            {profiles.map(({ label, url, icon }) => {
              const Icon = icon === 'github' ? GithubIcon : LinkedinIcon;
              return <li key={label}><a href={url} target="_blank" rel="noreferrer"><Icon size={17} aria-hidden="true" /> {label}</a></li>;
            })}
          </ul>
        </div>

        <figure className="hero-portrait">
          <div className="hero-photo">
            <img src="/New_Profile.jpg" width="2120" height="2120" alt={`${siteConfig.name} wearing a navy blazer outdoors`} fetchPriority="high" />
          </div>
          <figcaption><MapPin size={15} aria-hidden="true" /> Based in {siteConfig.location}</figcaption>
        </figure>

        <div className="hero-footer">
          <a className="hero-explore" href="#projects"><ArrowDown size={17} aria-hidden="true" /> Explore selected work</a>
        </div>
      </div>
    </section>
  );
}
