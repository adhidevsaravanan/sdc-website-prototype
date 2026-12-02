import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../layout/SectionHeading';
import { asset } from '../../utils/assets';

const notes = [
  {
    title: 'Mission',
    text: 'Give students a place to build things that matter. Workshops, sprints and live projects that turn classroom theory into working software.',
    tone: 'th-sticker-lime',
    tilt: 'th-tilt-left',
  },
  {
    title: 'Vision',
    text: 'A campus where anyone who wants to build can find the people, mentors and momentum to do it.',
    tone: 'th-sticker-pink',
    tilt: 'th-tilt-right',
  },
  {
    title: 'Community',
    text: 'Student-led and builder-first. Seniors, juniors and alumni sharing what they know, often over a terminal and a late-night problem.',
    tone: '',
    tilt: 'th-tilt-right',
  },
  {
    title: 'Faculty guidance',
    text: 'Faculty advisors help us keep the bar high — from event design to technical depth — while the students keep the ideas moving.',
    tone: 'th-sticker-purple',
    tilt: 'th-tilt-left',
  },
];

export function About() {
  return (
    <section id="about" className="section-block border-y-2 border-line bg-surface/40">
      <div className="container-page">
        <SectionHeading
          index="02"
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
            <div className="th-card th-tilt-left">
              <div className="image-hover relative aspect-[4/5] border-b-2 border-line">
                <img
                  src={asset('/assets/team-2.jpg')}
                  alt="Members of the Student Developers Cell"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3 bg-accent px-3 py-2 text-black">
                <span className="th-pixel text-xs">SDC · CIT campus</span>
                <span className="font-mono text-[11px]">EST. 2025</span>
              </div>
            </div>
            <p className="mt-7 rotate-[-3deg] font-handAlt text-2xl leading-tight text-muted">
              come as you are, leave with a project <ArrowUpRight size={16} className="th-arrow inline" />
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {notes.map((note, i) => (
                <article
                  key={note.title}
                  className={`th-card th-paper ${note.tilt} flex min-h-[230px] flex-col justify-between p-5`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={`th-sticker ${note.tone}`}>{String(i + 1).padStart(2, '0')}</span>
                    <ArrowUpRight size={18} className="th-arrow text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-3xl uppercase leading-none">{note.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{note.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="th-serif mt-12 max-w-2xl text-4xl leading-none sm:text-5xl">
              <span className="text-accent">show up, build something,</span> then bring someone else along.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
