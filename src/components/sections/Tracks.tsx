import { motion } from 'framer-motion';
import {
  Zap,
  Trophy,
  Wrench,
  Mic2,
  Handshake,
  BriefcaseBusiness,
  Compass,
  Palette,
  type LucideIcon,
} from 'lucide-react';
import { tracksData } from '../../data/tracksData';
import { SectionHeading } from '../layout/SectionHeading';

const icons: Record<string, LucideIcon> = {
  hackathons: Zap,
  'coding-contests': Trophy,
  workshops: Wrench,
  webinars: Mic2,
  mentorship: Handshake,
  'interview-prep': BriefcaseBusiness,
  'career-guidance': Compass,
  'design-contests': Palette,
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function Tracks() {
  const rest = tracksData.slice(4);

  return (
    <section id="tracks" className="section-block bg-canvas">
      <div className="container-page">
        <SectionHeading
          variant="split"
          eyebrow="02 / What we do"
          title={
            <>
              Eight ways we show up<span className="text-brand-text">.</span>
            </>
          }
          intro="Not just events on a calendar — different ways to learn, build, meet people and figure out what comes next."
        />

        <motion.div
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {tracksData.slice(0, 4).map((track, i) => {
            const Icon = icons[track.id];
            return (
              <motion.article key={track.id} variants={item}>
                <div className="card group h-full p-6 transition-colors duration-300 hover:border-brand-violet/60">
                  <div className="mb-8 flex items-start justify-between">
                    <span className="font-mono text-[11px] text-brand-text">0{i + 1}</span>
                    <span className="flex h-10 w-10 items-center justify-center border border-line/15 text-brand-text">
                      <Icon size={18} strokeWidth={1.7} />
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-tight">{track.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{track.description}</p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <div className="mt-12 grid gap-x-12 md:grid-cols-2">
          {rest.map((track, i) => {
            const Icon = icons[track.id];
            return (
              <article
                key={track.id}
                className="flex gap-4 border-t border-line/15 py-5 transition-colors"
              >
                <span className="mt-0.5 font-mono text-[11px] text-brand-text">0{i + 5}</span>
                <Icon size={17} strokeWidth={1.7} className="mt-0.5 flex-none text-muted" />
                <div>
                  <h3 className="font-display text-base font-bold">{track.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{track.description}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="rule" />
      </div>
    </section>
  );
}
