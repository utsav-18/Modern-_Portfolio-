import type { ReactNode } from 'react';
import { Asterisk } from 'lucide-react';

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><Asterisk aria-hidden="true" size={16} />{children}</p>;
}

export default function SectionHeading({ label, id, children, description }: {
  label: string;
  id: string;
  children: ReactNode;
  description?: string;
}) {
  return (
    <header className="section-heading" data-reveal="heading">
      <div><SectionLabel>{label}</SectionLabel><h2 id={id}>{children}</h2></div>
      {description && <p className="section-intro">{description}</p>}
    </header>
  );
}
