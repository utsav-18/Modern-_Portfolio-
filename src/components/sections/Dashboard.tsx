import { Briefcase, Cloud, GraduationCap, TerminalSquare } from 'lucide-react';
import { education, latestMilestone, socials } from '@/lib/data';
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
          <a className="bento-education" href="#education">
            <GraduationCap size={26} aria-hidden="true" /><h3>{education[0].institution}</h3><p>{education[0].program}</p><span className="micro">{education[0].duration}</span>
          </a>
          <a className="bento-milestone" href={`#${latestMilestone.id}`}>
            <Briefcase size={26} aria-hidden="true" /><h3>{latestMilestone.company}</h3>
            <p>{latestMilestone.role}</p><span className="micro">{latestMilestone.status}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
