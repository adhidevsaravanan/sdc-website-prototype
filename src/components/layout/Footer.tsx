import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon, LinkedinIcon, WhatsappIcon } from '../icons/SocialIcons';
import { MarqueeStrip } from '../ui/MarqueeStrip';
import { asset } from '../../utils/assets';

const socials = [
  { icon: InstagramIcon, href: 'https://www.instagram.com/sdc_cit/', label: 'Instagram' },
  { icon: LinkedinIcon, href: 'https://www.linkedin.com/company/sdc-cit/', label: 'LinkedIn' },
  { icon: WhatsappIcon, href: 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH', label: 'WhatsApp' },
];

const footerLinks = [
  { label: 'Pillars', href: '#pillars' },
  { label: 'About', href: '#about' },
  { label: 'What we do', href: '#tracks' },
  { label: 'Action plan', href: '#plan' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Stories', href: '#stories' },
  { label: 'Contact', href: '#contact' },
];

const marqueeItems = [
  'Student Developers Cell',
  'Coimbatore Institute of Technology',
  'Build · Ship · Repeat',
  'Est. 2025',
];

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="th-grid border-t-2 border-line bg-canvas">
      <MarqueeStrip tone="dark" font="display" items={marqueeItems} reverse className="border-b-2 border-line" />
      <div className="container-page py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-start gap-4">
              <img src={asset('/assets/logo.png')} alt="" className="mt-1 h-14 w-auto" />
              <div>
                <p className="font-display text-6xl uppercase leading-none sm:text-7xl">
                  SDC<span className="text-accent">.</span>
                </p>
                <p className="th-note mt-4 max-w-sm text-muted">
                  A student-led tech community at Coimbatore Institute of Technology. We build, ship
                  and learn in public.
                </p>
              </div>
            </div>
            <p className="th-sticker th-sticker-lime mt-8">CIT · COIMBATORE · INDIA</p>
          </div>

          <div className="lg:col-span-3">
            <p className="th-pixel mb-5 text-xs text-muted">Index</p>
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
                    <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                    {link.label}
                    <ArrowUpRight size={12} className="th-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="th-pixel mb-5 text-xs text-muted">Elsewhere</p>
            <div className="flex flex-wrap gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center border-2 border-line bg-surface text-ink transition-colors hover:bg-accent hover:text-black"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <a
              href="mailto:sdc@cit.edu.in"
              className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ink"
            >
              sdc@cit.edu.in <ArrowUpRight size={12} className="th-arrow" />
            </a>
          </div>
        </div>

        <div className="th-rule mt-14" />
        <div className="flex flex-col gap-3 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} SDC, CIT · Coimbatore, India</p>
          <p className="font-sans normal-case tracking-normal">Built by students, for students.</p>
        </div>
      </div>
    </footer>
  );
}
