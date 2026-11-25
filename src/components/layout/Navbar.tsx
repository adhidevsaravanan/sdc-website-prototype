import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { clsx } from 'clsx';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'What We Do', href: '#tracks' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setActiveSection(href.slice(1));
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 inset-x-0 z-50 transition-all duration-500',
          scrolled
            ? 'backdrop-blur-xl bg-black/40 dark:bg-black/40 border-b border-white/[0.06] shadow-xl shadow-black/20'
            : 'bg-transparent',
        )}
      >
        <div className="section-container">
          <nav className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="#"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 group"
            >
              <img
                src="/assets/logo.png"
                alt="SDC Logo"
                className="w-9 h-9 object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
              />
              <span className="font-bold text-sm tracking-tight text-white/90 group-hover:text-white transition-colors hidden sm:block">
                Student Developers Cell
              </span>
              <span className="font-bold text-sm tracking-tight text-white/90 group-hover:text-white transition-colors sm:hidden">
                SDC
              </span>
            </a>

            {/* Desktop nav */}
            <ul className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={clsx(
                      'px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200',
                      activeSection === link.href.slice(1)
                        ? 'text-white bg-white/10'
                        : 'text-white/60 hover:text-white hover:bg-white/8',
                    )}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Theme toggle */}
              <button
                onClick={toggle}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              {/* CTA */}
              <a
                href="https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex btn-primary text-xs px-4 py-2"
              >
                Join Community
              </a>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMenuOpen(o => !o)}
                className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={clsx(
          'fixed inset-0 z-40 lg:hidden transition-all duration-300',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        )}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        <div
          className={clsx(
            'absolute top-0 right-0 h-full w-72 bg-surface-1 border-l border-white/10 p-6 pt-20 transition-transform duration-300',
            menuOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <ul className="space-y-1">
            {navLinks.map(link => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="w-full text-left px-4 py-3 text-white/70 hover:text-white hover:bg-white/8 rounded-xl transition-all duration-200 text-sm font-medium"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <a
              href="https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center text-sm"
            >
              Join Community
            </a>
          </div>
          <div className="mt-4 flex items-center justify-center gap-4 pt-4 border-t border-white/10">
            <a href="https://www.instagram.com/sdc_cit/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors text-xs">Instagram</a>
            <span className="text-white/20">·</span>
            <a href="https://www.linkedin.com/company/sdc-cit/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors text-xs">LinkedIn</a>
          </div>
        </div>
      </div>
    </>
  );
}
