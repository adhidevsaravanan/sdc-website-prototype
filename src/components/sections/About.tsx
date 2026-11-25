import { motion } from 'framer-motion';
import { SectionHeading } from '../layout/SectionHeading';

const notes = [
  {
    title: 'Mission',
    text: 'Give students a place to build things that matter. Workshops, sprints and live projects that turn classroom theory into working software.',
  },
  {
    title: 'Vision',
    text: 'A campus where anyone who wants to build can find the people, mentors and momentum to do it.',
  },
  {
    title: 'Community',
    text: 'Student-led and builder-first. Seniors, juniors and alumni sharing what they know, often over a terminal and a late-night problem.',
  },
  {
    title: 'Faculty guidance',
    text: 'Faculty advisors help us keep the bar high — from event design to technical depth — while the students keep the ideas moving.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export function About() {
  return (
    <section id="about" className="section-block border-y border-line/10 bg-surface">
      <div className="container-page">
        <SectionHeading
          index="01"
          eyebrow="About the cell"
          title={
            <>
              Built by students,<br /> for students<span className="text-brand-text">.</span>
            </>
          }
          intro="SDC is the tech community at Coimbatore Institute of Technology — a place to learn out loud, ship early and find your people."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="image-hover relative aspect-[4/5] border border-line/15">
              <img
                src="/assets/team-2.jpg"
                alt="Members of the Student Developers Cell"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                SDC · CIT campus
              </p>
              <span className="chip">Est. 2025</span>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {notes.map((note, i) => (
              <motion.article
                key={note.title}
                variants={item}
                className="group grid grid-cols-[auto_1fr] gap-5 border-t border-line/15 py-6 sm:gap-10 sm:py-7"
              >
                <span className="pt-1 font-mono text-xs font-semibold text-brand-text">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {note.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{note.text}</p>
                </div>
              </motion.article>
            ))}
            <div className="rule" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
