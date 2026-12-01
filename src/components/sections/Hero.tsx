import { ArrowDown, Download, MapPin } from 'lucide-react';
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
          <p className="hero-introduction">I build web applications with React and Node.js and work across cloud infrastructure and applied AI.</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View my work</a>
            <a className="button button-secondary" href="#contact">Let’s connect</a>
          </div>

          <ul className="hero-links" aria-label="Professional links">
            {profiles.map(({ label, url, icon }) => {
              const Icon = icon === 'github' ? GithubIcon : LinkedinIcon;
              return <li key={label}><a href={url} target="_blank" rel="noreferrer"><Icon size={17} aria-hidden="true" /> {label}</a></li>;
            })}
            <li><a href={siteConfig.resume} target="_blank" rel="noreferrer"><Download size={17} aria-hidden="true" /> Résumé</a></li>
          </ul>
        </div>

        <figure className="hero-portrait">
          <div className="hero-photo">
            <img
              src="/hero-portrait-560.webp"
              srcSet="/hero-portrait-400.webp 400w, /hero-portrait-560.webp 560w, /hero-portrait-680.webp 680w, /hero-portrait-840.webp 840w"
              sizes="(max-width: 600px) 90vw, (max-width: 820px) 416px, (max-width: 1100px) 36vw, 424px"
              width="560"
              height="700"
              alt={`${siteConfig.name} wearing a violet blazer outdoors`}
              fetchPriority="high"
            />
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
