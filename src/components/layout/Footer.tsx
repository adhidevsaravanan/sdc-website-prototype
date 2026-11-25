import { Heart } from 'lucide-react';
import { InstagramIcon, LinkedinIcon, WhatsappIcon } from '../icons/SocialIcons';

const socials = [
  { icon: InstagramIcon, href: 'https://www.instagram.com/sdc_cit/', label: 'Instagram' },
  { icon: LinkedinIcon, href: 'https://www.linkedin.com/company/sdc-cit/', label: 'LinkedIn' },
  { icon: WhatsappIcon, href: 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH', label: 'WhatsApp' },
];

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06] bg-surface-1">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <img src="/assets/logo.png" alt="SDC Logo" className="w-8 h-8 object-contain" />
              <span className="font-bold text-white/90 text-sm">Student Developers Cell</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Empowering the next generation of builders at Coimbatore Institute of Technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">Navigate</p>
            <ul className="space-y-2">
              {footerLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={e => {
                      e.preventDefault();
                      const el = document.querySelector(link.href);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-white/40 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">Connect</p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 hover:bg-white/8 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {year} Student Developers Cell, CIT. All rights reserved.
          </p>
          <p className="text-white/30 text-xs flex items-center gap-1">
            Crafted with <Heart size={11} className="text-accent-400 fill-accent-400" /> by the SDC Developers Team
          </p>
        </div>
      </div>
    </footer>
  );
}
