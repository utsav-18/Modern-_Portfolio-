import { useRef, useState, type FormEvent } from 'react';
import { ChevronDown, Copy, Download, Mail, Send } from 'lucide-react';
import { siteConfig, socials } from '@/lib/data';
import { GithubIcon, LinkedinIcon } from '@/components/ui/icons';
import { SectionLabel } from '@/components/ui/SectionHeading';

const config = {
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
};

const subjects = [
  'Website design and development',
  'Full-stack web application',
  'Mobile app development',
  'UI/UX design and prototyping',
  'Backend APIs and integrations',
  'E-commerce and payment integration',
  'Bug fixing and maintenance',
  'Performance, SEO, and accessibility',
  'Cloud deployment and DevOps',
  'Database design and optimization',
  'Automation and custom software',
  'Other or not sure yet',
];

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const sending = useRef(false);
  const [copyStatus, setCopyStatus] = useState('');
  const configured = Boolean(config.publicKey && config.service && config.template);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured || sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    sending.current = true;
    setStatus('sending');
    try {
      const { send } = await import('@emailjs/browser');
      await send(config.service, config.template, Object.fromEntries(data), { publicKey: config.publicKey });
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      sending.current = false;
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyStatus('Email copied to clipboard.');
    } catch {
      setCopyStatus('Clipboard unavailable. You can select the email address to copy it.');
    }
  }

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <div className="contact-copy" data-reveal>
          <SectionLabel>Contact</SectionLabel>
          <h2 id="contact-title">Let’s build<br /> something <em>extraordinary.</em></h2>
          <p>Have a project, role, or collaboration in mind? I’d like to hear what you’re working on.</p>
          <div className="email-copy">
            <a href={`mailto:${siteConfig.email}`}><Mail size={19} aria-hidden="true" />{siteConfig.email}</a>
            <button className="icon-button" type="button" aria-label="Copy email address" onClick={copyEmail}><Copy size={18} aria-hidden="true" /></button>
          </div>
          <p className="copy-status" role="status">{copyStatus}</p>
          <div className="contact-links">
            {socials.filter(({ icon }) => icon !== 'mail').map(({ label, url, icon }) => (
              <a href={url} key={label} target="_blank" rel="noreferrer">
                {icon === 'github' ? <GithubIcon size={17} aria-hidden="true" /> : <LinkedinIcon size={17} aria-hidden="true" />}{label}
              </a>
            ))}
            <a href={siteConfig.resume} target="_blank" rel="noreferrer"><Download size={16} aria-hidden="true" /> Résumé</a>
          </div>
        </div>
        {configured ? (
          <form className="contact-form" onSubmit={handleSubmit} aria-labelledby="form-title" data-reveal onChange={() => {
            if (status === 'error' || status === 'sent') setStatus('idle');
          }}>
            <h3 id="form-title">Send a message</h3>
            <fieldset disabled={status === 'sending'}>
              <div className="field-row">
                <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
                <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
              </div>
              <label>What are you working on?
                <span className="select-wrap">
                  <select name="subject" required defaultValue="">
                    <option value="" disabled>Select a topic</option>
                    {subjects.map((subject) => <option key={subject}>{subject}</option>)}
                  </select>
                  <ChevronDown size={17} aria-hidden="true" />
                </span>
              </label>
              <label>Message<textarea name="message" rows={4} required maxLength={4000} /></label>
              <button type="submit" className="button button-primary"><Send size={17} aria-hidden="true" />{status === 'sending' ? 'Sending…' : 'Send message'}</button>
            </fieldset>
            <div role="status" aria-live="polite">{status === 'sending' && 'Sending your message.'}{status === 'sent' && 'Message sent. Thank you for reaching out.'}</div>
            {status === 'error' && <p className="form-error" role="alert">Your message could not be sent. Try again or email me directly.</p>}
          </form>
        ) : (
          <div className="contact-direct" data-reveal>
            <Mail size={32} aria-hidden="true" /><h3>Email me directly</h3>
            <a className="button button-primary" href={`mailto:${siteConfig.email}`}>Open email app</a>
          </div>
        )}
      </div>
    </section>
  );
}
