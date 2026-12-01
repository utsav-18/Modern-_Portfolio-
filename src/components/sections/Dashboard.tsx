import { BookOpen, Cloud, GraduationCap, TerminalSquare } from 'lucide-react';
import { siteConfig, socials } from '@/lib/data';
import { GithubIcon } from '@/components/ui/icons';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Dashboard({ onTerminal }: { onTerminal: () => void }) {
  const github = socials.find(({ icon }) => icon === 'github');
  return (
    <section id="workspace" className="section dashboard-section" aria-labelledby="workspace-title">
      <div className="shell">
        <SectionHeading label="Developer dashboard" id="workspace-title">The <em>workspace.</em></SectionHeading>
        <div className="bento" data-reveal>
          <article className="bento-terminal" id="terminal">
            <TerminalSquare size={26} aria-hidden="true" />
            <h3>Developer terminal</h3>
            <p>Explore the portfolio with commands, history, and a few hidden details.</p>
            <button className="button button-primary" type="button" onClick={onTerminal}>Launch terminal</button>
            <span className="terminal-watermark" aria-hidden="true">&gt;_</span>
          </article>
          {github && <a className="bento-github" id="github" href={github.url} target="_blank" rel="noreferrer">
            <GithubIcon size={26} aria-hidden="true" /><h3>GitHub</h3><p>Browse code and public activity.</p><span className="micro">@utsav-18</span>
          </a>}
          <a className="bento-learning" href="#skills">
            <Cloud size={26} aria-hidden="true" /><h3>Currently learning</h3><p>AWS and applied AI</p><span className="micro">Explore the stack</span>
          </a>
          <a className="bento-education" href="#experience">
            <GraduationCap size={26} aria-hidden="true" /><h3>{siteConfig.university}</h3><p>{siteConfig.degree}</p><span className="micro">{siteConfig.educationDates}</span>
          </a>
          <a className="bento-resume" href={siteConfig.resume} target="_blank" rel="noreferrer">
            <BookOpen size={26} aria-hidden="true" /><h3>Résumé</h3><p>Education, work, and qualifications.</p><span className="micro">View PDF</span>
          </a>
        </div>
      </div>
    </section>
  );
}
