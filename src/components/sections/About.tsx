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

export function About() {
  return (
    <section id="about" className="section-block border-y border-line/15 bg-surface">
      <div className="container-page">
        <SectionHeading
          index="01"
          eyebrow="About the cell"
          title={
            <>
              Built by students,<br /> for students<span className="text-accent">.</span>
            </>
          }
          intro="SDC is the tech community at Coimbatore Institute of Technology — a place to learn out loud, ship early and find your people."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="image-hover relative aspect-[4/5] border border-line/15">
              <img
                src="/assets/team-2.jpg"
                alt="Members of the Student Developers Cell"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 border-b border-line/15 pb-4">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
                SDC · CIT campus
              </p>
              <span className="chip">Est. 2025</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            {notes.map((note, i) => (
              <article
                key={note.title}
                className="group grid grid-cols-[auto_1fr] gap-5 border-t border-line/15 py-6 sm:gap-10 sm:py-7"
              >
                <span className="pt-1 font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="display text-2xl sm:text-3xl">{note.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{note.text}</p>
                </div>
              </article>
            ))}
            <div className="rule" />

            <p className="display mt-10 max-w-2xl text-3xl leading-tight text-muted sm:text-4xl">
              <span className="marker italic text-ink">Show up, build something,</span> then bring someone else along.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
