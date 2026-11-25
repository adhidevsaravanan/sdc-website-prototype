import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { useTheme } from '../../hooks/useTheme';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'What we do', href: '#tracks' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

const communityLink = 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH';

export function Navbar() {
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map(link => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);

    if (!sections.length) return;
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(entry => entry.isIntersecting);
        if (visible.length) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    );
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setActiveSection(href);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
          scrolled
            ? 'border-line/10 bg-canvas/90 backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="container-page">
          <nav className="flex h-[72px] items-center justify-between gap-4" aria-label="Main navigation">
            <a
              href="#"
              onClick={event => {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center gap-2.5"
            >
              <img
                src="/assets/logo.png"
                alt=""
                className="h-8 w-auto transition-[filter] duration-300 group-hover:brightness-110"
              />
              <span className="font-display text-base font-bold tracking-tight">
                SDC<span className="text-brand-text">.</span>
              </span>
              <span className="hidden h-4 w-px bg-line/20 sm:block" />
              <span className="hidden text-xs font-medium text-muted sm:block">
                Students' Developers Cell, CIT
              </span>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    aria-current={activeSection === link.href ? 'true' : undefined}
                    className={clsx(
                      'relative px-3 py-2 text-[13px] font-semibold transition-colors',
                      activeSection === link.href ? 'text-ink' : 'text-muted hover:text-ink',
                    )}
                  >
                    {link.label}
                    <span
                      className={clsx(
                        'absolute inset-x-3 -bottom-0.5 h-[2px] origin-left bg-brand-violet transition-transform duration-300',
                        activeSection === link.href ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                    <span className="sr-only">{i + 1}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                className="flex h-9 w-9 items-center justify-center border border-line/15 text-muted transition-colors hover:border-brand-violet hover:text-ink"
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <a href={communityLink} target="_blank" rel="noopener noreferrer" className="btn-primary hidden !px-4 !py-2 text-xs sm:inline-flex">
                Join us <ArrowUpRight size={14} />
              </a>
              <button
                onClick={() => setMenuOpen(open => !open)}
                className="flex h-9 w-9 items-center justify-center border border-line/15 text-ink lg:hidden"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={17} /> : <Menu size={17} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div
        className={clsx(
          'fixed inset-0 z-40 transition-opacity duration-300 lg:hidden',
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <button
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
        />
        <div
          className={clsx(
            'absolute right-0 top-0 flex h-full w-[min(88vw,340px)] flex-col border-l border-line/15 bg-surface p-7 pt-24 transition-transform duration-300',
            menuOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <p className="eyebrow mb-6">Navigate</p>
          <ul className="space-y-1">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="group flex w-full items-baseline gap-4 border-b border-line/10 py-3 text-left"
                >
                  <span className="font-mono text-[11px] text-brand-text">0{i + 1}</span>
                  <span className="font-display text-2xl font-bold text-ink group-hover:text-brand-text">
                    {link.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <a href={communityLink} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 justify-center">
            Join the community <ArrowUpRight size={15} />
          </a>
          <p className="eyebrow mt-auto pt-8">CIT · Coimbatore</p>
        </div>
      </div>
    </>
  );
}
