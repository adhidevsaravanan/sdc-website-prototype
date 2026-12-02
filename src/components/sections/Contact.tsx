import { ArrowUpRight, Mail } from 'lucide-react';
import { WhatsappIcon, InstagramIcon, LinkedinIcon } from '../icons/SocialIcons';
import { SectionHeading } from '../layout/SectionHeading';
import { MarqueeStrip } from '../ui/MarqueeStrip';
import { MagnetButton } from '../reactbits/MagnetButton';
import { asset } from '../../utils/assets';

const links = [
  {
    icon: WhatsappIcon,
    label: 'WhatsApp',
    sub: 'Event updates, fastest',
    meta: 'Join group',
    href: 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH',
    tone: 'bg-accent',
  },
  {
    icon: InstagramIcon,
    label: 'Instagram',
    sub: 'Photos and announcements',
    meta: '@sdc_cit',
    href: 'https://www.instagram.com/sdc_cit/',
    tone: 'bg-pink',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    sub: 'Opportunities and alumni',
    meta: 'SDC CIT',
    href: 'https://www.linkedin.com/company/sdc-cit/',
    tone: 'bg-lime',
  },
  {
    icon: Mail,
    label: 'Email',
    sub: 'Collaborations and questions',
    meta: 'sdc@cit.edu.in',
    href: 'mailto:sdc@cit.edu.in',
    tone: 'bg-purple text-white',
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-block">
      <MarqueeStrip
        tone="lime"
        font="display"
        items={['BE KIND.', 'MAKE A CHANGE.', 'DON’T FLY SOLO.']}
        className="mb-16 border-y-2 border-line"
      />
      <div className="container-page">
        <SectionHeading
          index="09"
          eyebrow="Get in touch"
          title={<>Find your people<span className="text-accent">.</span></>}
          intro="First-year or final-year, coder or designer — if you want to build, there's a place here. Start with any one of these."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {links.map(({ icon: Icon, label, sub, meta, href, tone }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border-b-2 border-line py-5 transition-colors first:border-t-2 hover:bg-surface"
              >
                <span className="th-sticker flex-none">{String(i + 1).padStart(2, '0')}</span>
                <span
                  className={`flex h-14 w-14 flex-none items-center justify-center border-2 border-line ${tone}`}
                >
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-3xl uppercase leading-none">{label}</span>
                  <span className="mt-2 block text-xs text-muted">{sub}</span>
                </span>
                <span className="ml-auto flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  <span className="hidden sm:inline">{meta}</span>
                  <ArrowUpRight size={16} className="th-arrow text-accent" />
                </span>
              </a>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="th-card th-tilt-left flex min-h-[380px] flex-col justify-between overflow-hidden bg-black p-8 text-white sm:p-10">
              <img
                src={asset('/assets/logo.png')}
                alt=""
                className="pointer-events-none absolute -bottom-10 -right-8 h-56 w-auto opacity-10"
              />
              <div className="relative">
                <p className="th-pixel text-xs text-accent">SDC / CIT</p>
                <p className="mt-6 font-serif text-5xl italic leading-[0.9] sm:text-6xl">
                  Come build<br />with us.
                </p>
              </div>
              <div className="relative mt-10">
                <p className="th-note max-w-xs text-white/80">
                  No experience needed. Just show up, ask questions and start making things with people who care.
                </p>
                <MagnetButton
                  href="https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  Say hello <ArrowUpRight size={15} className="th-arrow" />
                </MagnetButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
