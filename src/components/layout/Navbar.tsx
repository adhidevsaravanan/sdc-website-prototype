import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, ArrowUpRight, Plus } from 'lucide-react';
import { clsx } from 'clsx';
import { useTheme } from '../../hooks/useTheme';
import { useDialog } from '../../hooks/useDialog';
import { asset } from '../../utils/assets';
import { MagnetButton } from '../reactbits/MagnetButton';
import { FlipText } from '../ui/FlipText';
import { MarqueeStrip } from '../ui/MarqueeStrip';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'What we do', href: '#tracks' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

const communityLink = 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH';

const announcements = [
  'Student Developers Cell · CIT',
  'Learn out loud',
  'Build with us',
];

export function Navbar() {
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const drawerRef = useDialog<HTMLDivElement>(menuOpen, () => setMenuOpen(false));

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
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
    );
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setActiveSection(href);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-50 border-b-2 border-line bg-canvas transition-shadow duration-200',
          scrolled && 'shadow-[0_4px_0_rgb(var(--ink)/0.12)]',
        )}
      >
        <MarqueeStrip items={announcements} tone="yellow" font="pixel" fast className="border-b-2 border-line" />

        <div className="container-page">
          <nav className="flex h-[62px] items-center justify-between gap-4" aria-label="Main navigation">
            <a
              href={import.meta.env.BASE_URL}
              onClick={event => {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex flex-none items-center gap-2.5"
            >
              <img src={asset('/assets/logo.png')} alt="" className="h-8 w-auto" />
              <span className="font-display text-2xl uppercase leading-none tracking-tight">
                SDC<span className="text-accent">.</span>
              </span>
              <span className="sr-only">home</span>
              <FlipText first="CIT / Coimbatore" second="Built by students" className="ml-3 hidden xl:inline-block" />
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    aria-current={activeSection === link.href ? 'true' : undefined}
                    className={clsx(
                      'relative px-3 py-2 font-condensed text-[17px] uppercase tracking-[0.1em] transition-colors',
                      activeSection === link.href ? 'text-ink' : 'text-muted hover:text-ink',
                    )}
                  >
                    <span className="mr-1 font-mono text-[10px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex flex-none items-center gap-2">
              <button
                onClick={toggle}
                className="flex h-9 w-9 items-center justify-center border-2 border-line bg-surface text-ink transition-colors hover:bg-accent hover:text-black"
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <MagnetButton
                href={communityLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden !px-4 !py-2 text-xs sm:inline-flex"
              >
                Join us <ArrowUpRight size={14} />
              </MagnetButton>
              <button
                onClick={() => setMenuOpen(open => !open)}
                className="flex h-9 w-9 items-center justify-center border-2 border-line bg-surface text-ink lg:hidden"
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
          'fixed inset-0 z-40 transition-opacity duration-200 lg:hidden',
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <button
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 bg-black/60"
          tabIndex={menuOpen ? 0 : -1}
        />
        <div
          ref={drawerRef}
          tabIndex={-1}
          className={clsx(
            'th-grid absolute right-0 top-0 flex h-full w-[min(92vw,380px)] flex-col border-l-2 border-line p-7 pt-28 transition-transform duration-300',
            menuOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <span className="th-sticker th-sticker-pink self-start">INDEX / 2026</span>
          <p className="mt-5 font-hand text-3xl leading-none">where do you want to go?</p>
          <ul className="mt-6 space-y-2">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  tabIndex={menuOpen ? 0 : -1}
                  className="group flex w-full items-baseline gap-3 border-b-2 border-line py-2 text-left"
                >
                  <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-3xl uppercase leading-none text-ink transition-colors group-hover:text-accent">
                    {link.label}
                  </span>
                  <Plus size={15} className="ml-auto th-arrow text-accent" />
                </button>
              </li>
            ))}
          </ul>
          <MagnetButton
            href={communityLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 justify-center"
          >
            Join the community <ArrowUpRight size={15} />
          </MagnetButton>
          <p className="eyebrow mt-auto pt-8">CIT · Coimbatore · 11°N 76°E</p>
        </div>
      </div>
    </>
  );
}
