import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon, LinkedinIcon, WhatsappIcon } from '../icons/SocialIcons';

const socials = [
  { icon: InstagramIcon, href: 'https://www.instagram.com/sdc_cit/', label: 'Instagram' },
  { icon: LinkedinIcon, href: 'https://www.linkedin.com/company/sdc-cit/', label: 'LinkedIn' },
  { icon: WhatsappIcon, href: 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH', label: 'WhatsApp' },
];

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'What we do', href: '#tracks' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-line/10 bg-surface">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-start gap-4">
              <img src="/assets/logo.png" alt="" className="mt-1 h-12 w-auto" />
              <div>
                <p className="display text-5xl leading-none sm:text-6xl">SDC<span className="text-brand-text">.</span></p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  A student-led tech community at Coimbatore Institute of Technology. We build, ship and learn in public.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5">Index</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-2">
              {footerLinks.map((link, i) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={event => {
                      event.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="group flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <span className="font-mono text-[10px] text-brand-text">0{i + 1}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5">Elsewhere</p>
            <div className="flex flex-wrap gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-line/15 text-muted transition-colors hover:border-brand-violet hover:text-brand-text"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <a
              href="mailto:sdc@cit.edu.in"
              className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
            >
              sdc@cit.edu.in <ArrowUpRight size={12} />
            </a>
          </div>
        </div>

        <div className="rule mt-14 pt-6" />
        <div className="flex flex-col gap-3 pt-5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} SDC, CIT · Coimbatore, India</p>
          <p>Built by students, for students.</p>
        </div>
      </div>
    </footer>
  );
}
