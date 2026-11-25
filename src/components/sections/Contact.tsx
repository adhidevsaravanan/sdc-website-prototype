import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { WhatsappIcon, InstagramIcon, LinkedinIcon } from '../icons/SocialIcons';
import { MagnetButton } from '../reactbits/MagnetButton';

const links = [
  {
    icon: WhatsappIcon,
    label: 'Join WhatsApp Community',
    sub: 'Get instant updates on events',
    href: 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH',
    color: 'text-green-400',
    bg: 'bg-green-500/10 hover:bg-green-500/15 border-green-500/20',
  },
  {
    icon: InstagramIcon,
    label: 'Follow on Instagram',
    sub: '@sdc_cit — behind the scenes',
    href: 'https://www.instagram.com/sdc_cit/',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10 hover:bg-pink-500/15 border-pink-500/20',
  },
  {
    icon: LinkedinIcon,
    label: 'Connect on LinkedIn',
    sub: 'Professional updates & opportunities',
    href: 'https://www.linkedin.com/company/sdc-cit/',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 hover:bg-blue-500/15 border-blue-500/20',
  },
  {
    icon: Mail,
    label: 'Email Us',
    sub: 'For collaborations & queries',
    href: 'mailto:sdc@cit.edu.in',
    color: 'text-accent-400',
    bg: 'bg-accent-500/10 hover:bg-accent-500/15 border-accent-500/20',
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-600/8 rounded-full blur-[80px]" />
      </div>

      <div className="section-container">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/50 text-xs font-medium mb-4">
            Join Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5">
            Ready to{' '}
            <span className="gradient-text">build together?</span>
          </h2>
          <p className="text-white/55 max-w-xl mx-auto text-base text-balance">
            Whether you're a first-year student or a final-year engineer — there's a place for you at SDC.
            Reach out and become part of the community.
          </p>
        </motion.div>

        {/* Community links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
          {links.map(({ icon: Icon, label, sub, href, color, bg }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center gap-4 p-4 rounded-2xl border ${bg} transition-all duration-300`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center flex-none`}>
                <Icon size={18} className={color} />
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-white text-sm font-semibold leading-tight">{label}</p>
                <p className="text-white/40 text-xs mt-0.5">{sub}</p>
              </div>
              <ArrowRight size={14} className="text-white/20 group-hover:text-white/60 group-hover:translate-x-0.5 transition-all duration-200 flex-none" />
            </motion.a>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          className="relative overflow-hidden p-8 sm:p-12 rounded-2xl border border-accent-500/20 bg-gradient-to-br from-accent-600/10 via-transparent to-cyan-600/5 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-accent-600/10 rounded-full blur-3xl" />
          </div>
          <h3 className="relative text-2xl sm:text-3xl font-black text-white mb-3">
            Join the Student Developers Cell
          </h3>
          <p className="relative text-white/50 text-sm mb-7 max-w-md mx-auto">
            Be part of a movement where passion meets purpose, and learning becomes innovation.
            Your journey starts here.
          </p>
          <MagnetButton
            as="a"
            href="https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH"
            target="_blank"
            rel="noopener noreferrer"
            className="relative btn-primary text-sm px-8 py-3.5 rounded-xl shadow-xl shadow-accent-600/30"
          >
            Join Community
            <ArrowRight size={16} />
          </MagnetButton>
        </motion.div>
      </div>
    </section>
  );
}
