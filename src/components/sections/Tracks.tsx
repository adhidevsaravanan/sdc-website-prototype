import { motion } from 'framer-motion';
import { tracksData } from '../../data/tracksData';
import { SpotlightCard } from '../reactbits/SpotlightCard';

const spotlightColors: Record<string, string> = {
  hackathons: 'rgba(139,92,246,0.18)',
  'coding-contests': 'rgba(34,211,238,0.18)',
  workshops: 'rgba(52,211,153,0.18)',
  webinars: 'rgba(251,146,60,0.18)',
  mentorship: 'rgba(244,114,182,0.18)',
  'interview-prep': 'rgba(234,179,8,0.18)',
  'career-guidance': 'rgba(45,212,191,0.18)',
  'design-contests': 'rgba(217,70,239,0.18)',
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Tracks() {
  return (
    <section id="tracks" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="section-container">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/50 text-xs font-medium mb-4">
            What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5">
            Eight ways we help you{' '}
            <span className="gradient-text">grow</span>
          </h2>
          <p className="text-white/55 max-w-xl mx-auto text-base text-balance">
            From hackathons to mentorship — SDC covers every dimension of a developer's growth.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {tracksData.map(track => (
            <motion.div key={track.id} variants={item}>
              <SpotlightCard
                className="h-full"
                spotlightColor={spotlightColors[track.id] || 'rgba(99,102,241,0.15)'}
              >
                <div className={`absolute inset-0 opacity-10 bg-gradient-to-br ${track.gradient} rounded-2xl`} />
                <div className="relative p-5">
                  <span className="text-3xl mb-4 block">{track.icon}</span>
                  <h3 className="text-white font-semibold text-sm mb-2">{track.title}</h3>
                  <p className="text-white/50 text-xs leading-relaxed">{track.description}</p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
