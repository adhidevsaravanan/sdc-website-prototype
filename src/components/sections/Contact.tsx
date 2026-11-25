import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { WhatsappIcon, InstagramIcon, LinkedinIcon } from '../icons/SocialIcons';
import { SectionHeading } from '../layout/SectionHeading';

const links = [
  {
    icon: WhatsappIcon,
    label: 'WhatsApp',
    sub: 'Event updates, fastest',
    meta: 'Join group',
    href: 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH',
  },
  {
    icon: InstagramIcon,
    label: 'Instagram',
    sub: 'Photos and announcements',
    meta: '@sdc_cit',
    href: 'https://www.instagram.com/sdc_cit/',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    sub: 'Opportunities and alumni',
    meta: 'SDC CIT',
    href: 'https://www.linkedin.com/company/sdc-cit/',
  },
  {
    icon: Mail,
    label: 'Email',
    sub: 'Collaborations and questions',
    meta: 'sdc@cit.edu.in',
    href: 'mailto:sdc@cit.edu.in',
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-block bg-canvas">
      <div className="container-page">
        <SectionHeading
          index="06"
          eyebrow="Get in touch"
          title={
            <>
              Find your people<span className="text-brand-text">.</span>
            </>
          }
          intro="First-year or final-year, coder or designer — if you want to build, there's a place here. Start with any one of these."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {links.map(({ icon: Icon, label, sub, meta, href }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-t border-line/15 py-5 transition-colors last:border-b hover:bg-surface sm:gap-6 sm:px-3"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
              >
                <span className="font-mono text-[11px] text-brand-text">0{i + 1}</span>
                <span className="flex items-center gap-4">
                  <Icon size={20} strokeWidth={1.7} className="flex-none text-muted" />
                  <span>
                    <span className="block font-display text-lg font-bold">{label}</span>
                    <span className="mt-0.5 block text-xs text-muted">{sub}</span>
                  </span>
                </span>
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  <span className="hidden sm:inline">{meta}</span>
                  <ArrowUpRight size={15} className="text-brand-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.a>
            ))}
          </div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden bg-brand-violet p-8 text-white sm:p-10">
              <img
                src="/assets/logo.png"
                alt=""
                className="pointer-events-none absolute -bottom-10 -right-8 h-56 w-auto opacity-20"
              />
              <div className="relative">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
                  SDC / CIT
                </p>
                <p className="display mt-6 text-4xl leading-[1.05] sm:text-5xl">
                  Come build<br />with us<span className="text-accent-soft dark:text-accent">.</span>
                </p>
              </div>
              <div className="relative mt-10">
                <p className="max-w-xs text-sm leading-relaxed text-white/80">
                  No experience needed. Just show up, ask questions and start making things with people who care.
                </p>
                <a
                  href="https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 bg-white px-5 py-2.5 text-sm font-bold text-brand-violet transition-colors hover:bg-white/90"
                >
                  Say hello <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
