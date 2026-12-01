import { ArrowUp } from 'lucide-react';
import Monogram from '@/components/ui/Monogram';
import { siteConfig } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-layout">
        <a href="#top" className="footer-brand"><Monogram />{siteConfig.name}</a>
        <span>{siteConfig.role}</span>
        <a href="#top"><ArrowUp size={16} aria-hidden="true" /> Back to top</a>
      </div>
    </footer>
  );
}
