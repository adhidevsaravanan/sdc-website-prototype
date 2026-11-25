import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { eventsSnapshot } from '../../data/eventsSnapshot';
import { membersSnapshot } from '../../data/membersSnapshot';
import { tracksData } from '../../data/tracksData';

const stats = [
  { value: String(eventsSnapshot.length).padStart(2, '0'), label: 'Events archived' },
  { value: String(tracksData.length).padStart(2, '0'), label: 'Focus areas' },
  { value: String(membersSnapshot.length).padStart(2, '0'), label: 'Core team' },
];

const communityLink = 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH';

export function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-canvas pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-36">
      <div className="halftone pointer-events-none absolute -right-24 -top-16 h-[420px] w-[420px] opacity-40" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] border border-line/10" />
      <div className="pointer-events-none absolute -left-28 top-[42%] h-[300px] w-[300px] border border-line/10" />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <img src="/assets/logo.png" alt="" className="h-6 w-auto" />
            <p className="eyebrow">Student Developers Cell · CIT</p>
            <span className="chip">Coimbatore, India</span>
          </div>

          <h1 className="display text-[clamp(3.1rem,8vw,7rem)]">
            Student<br />
            <span className="marker">Developers</span><br />
            Cell<span className="text-brand-text">.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            A student-run community for people who like to make things. Hackathons, workshops, late-night builds and the friends you make along the way.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button onClick={() => scrollTo('#events')} className="btn-primary">
              See what we do <ArrowUpRight size={16} />
            </button>
            <a href={communityLink} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Join the community
            </a>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line/15 pt-6 sm:gap-8">
            {stats.map(stat => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold leading-none sm:text-4xl">{stat.value}</p>
                <p className="mt-2 font-mono text-[10px] uppercase leading-tight tracking-[0.12em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
            <img
              src="/assets/logo.png"
              alt=""
              className="pointer-events-none absolute -right-6 -top-10 h-40 w-auto opacity-10"
            />
            <div className="image-hover relative aspect-[4/5] border border-line/15">
              <img
                src="/assets/team-1.jpg"
                alt="SDC students at a campus event"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="image-hover absolute -bottom-8 -left-6 aspect-[4/3] w-1/2 border-4 border-canvas shadow-xl shadow-ink/10 sm:-left-10">
              <img
                src="/assets/team-2.jpg"
                alt="SDC members collaborating"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -top-4 left-6 -rotate-6 bg-accent px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent-ink shadow-md">
              Est. 2025
            </div>
            <p className="absolute bottom-5 right-5 z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
              SDC / CIT · 11°N 76°E
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollTo('#about')}
        className="container-page mt-16 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink lg:mt-24"
      >
        <ArrowDown size={13} /> Scroll to explore
      </button>
    </section>
  );
}
