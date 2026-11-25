import { motion } from 'framer-motion';
import { ArrowRight, Users, Zap, Trophy } from 'lucide-react';
import { AnimatedGrid } from '../reactbits/AnimatedGrid';
import { ShinyText } from '../reactbits/ShinyText';
import { MagnetButton } from '../reactbits/MagnetButton';

const stats = [
  { label: 'Active Members', value: '150+', icon: Users },
  { label: 'Flagship Events', value: '10+', icon: Zap },
  { label: 'Competitions Won', value: '25+', icon: Trophy },
];

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      <AnimatedGrid />

      {/* Top badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mb-6"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-500/30 bg-accent-600/10 text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <ShinyText text="Coimbatore Institute of Technology" className="text-sm" />
        </div>
      </motion.div>

      {/* Main heading */}
      <motion.div
        className="relative z-10 text-center max-w-4xl px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[1.05] text-balance mb-6">
          Student{' '}
          <span className="relative">
            <span className="gradient-text">Developers</span>
          </span>
          {' '}Cell
        </h1>

        <p className="text-white/55 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10 text-balance">
          A powerhouse of student innovation, engineering, and execution. We don't just follow
          technology — we define it. Coders, creators, and problem-solvers, driven by real challenges
          and real impact.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagnetButton
            className="btn-primary text-sm px-8 py-3.5 rounded-xl shadow-xl shadow-accent-600/30"
            onClick={() => scrollTo('#events')}
          >
            Explore Events
            <ArrowRight size={16} />
          </MagnetButton>
          <MagnetButton
            as="a"
            href="https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-sm px-8 py-3.5 rounded-xl"
          >
            Join Community
          </MagnetButton>
        </div>
      </motion.div>

      {/* Stats bento */}
      <motion.div
        className="relative z-10 mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1.5 p-5 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300"
          >
            <Icon size={20} className="text-accent-400 mb-1" />
            <span className="text-3xl font-black text-white">{value}</span>
            <span className="text-white/40 text-xs text-center">{label}</span>
          </div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <span className="text-white/20 text-xs">scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  );
}
