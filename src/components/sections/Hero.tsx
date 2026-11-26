import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { eventsSnapshot } from '../../data/eventsSnapshot';
import { membersSnapshot } from '../../data/membersSnapshot';
import { tracksData } from '../../data/tracksData';
import { AnimatedGrid } from '../reactbits/AnimatedGrid';
import { InfiniteMarquee } from '../reactbits/InfiniteMarquee';
import { MagnetButton } from '../reactbits/MagnetButton';
import { ShinyText } from '../reactbits/ShinyText';
import { TiltedCard } from '../reactbits/TiltedCard';
import { NumberTicker } from '../ui/NumberTicker';

const stats = [
  { value: eventsSnapshot.length, label: 'Events archived' },
  { value: tracksData.length, label: 'Focus areas' },
  { value: membersSnapshot.length, label: 'Core team' },
];

const marqueeItems = [
  'Hackathons',
  'Workshops',
  'Coding contests',
  'Mentorship',
  'Design sprints',
  'Career guidance',
  'Community',
  'Built in Coimbatore',
];

const communityLink = 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH';

export function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const headline = [
    { text: 'Student', italic: false },
    { text: 'Developers', italic: true },
    { text: 'Cell', italic: false },
  ];

  return (
    <section className="relative overflow-hidden bg-canvas pb-14 pt-28 sm:pt-32 lg:pb-16 lg:pt-36">
      <AnimatedGrid />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <img src="/assets/logo.png" alt="" className="h-7 w-auto" />
              <p className="eyebrow">
                <ShinyText text="Student Developers Cell · CIT" />
              </p>
              <span className="chip">Coimbatore, India</span>
            </div>

            <h1 className="display text-[clamp(3.6rem,9vw,8.5rem)]">
              {headline.map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                  <span className={`block ${line.italic ? 'italic text-accent' : ''}`}>
                    {line.text}
                    {i === headline.length - 1 && <span className="not-italic text-accent">.</span>}
                  </span>
                </span>
              ))}
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              A student-run community at Coimbatore Institute of Technology. We run hackathons,
              workshops and long conversations that turn ideas into working software.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagnetButton onClick={() => scrollTo('#events')} className="btn-primary">
                See what we do <ArrowUpRight size={16} />
              </MagnetButton>
              <MagnetButton
                href={communityLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Join the community
              </MagnetButton>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line/15 pt-6 sm:gap-8">
              {stats.map(stat => (
                <div key={stat.label}>
                  <p className="display text-4xl leading-none sm:text-5xl">
                    <NumberTicker value={stat.value} />
                  </p>
                  <p className="mt-2 font-mono text-[12px] uppercase leading-tight tracking-[0.12em] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
              <TiltedCard className="relative">
                <div className="image-hover relative aspect-[4/5]">
                  <img
                    src="/assets/team-1.jpg"
                    alt="SDC students at a campus event"
                    className="h-full w-full object-cover"
                  />
                </div>
              </TiltedCard>
              <div className="image-hover absolute -bottom-8 -left-4 aspect-[4/3] w-1/2 border-[6px] border-canvas sm:-left-8">
                <img
                  src="/assets/team-2.jpg"
                  alt="SDC members collaborating"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="absolute -top-3 right-0 bg-accent px-3 py-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-accent-ink">
                Est. 2025
              </span>
              <p className="absolute bottom-4 right-4 z-10 bg-ink/70 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-canvas">
                SDC / CIT · 11°N 76°E
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => scrollTo('#about')}
          className="mt-16 flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent lg:mt-20"
        >
          <ArrowDown size={13} /> Scroll to explore
        </button>
      </div>

      <div className="relative mt-10 border-y border-line/15">
        <InfiniteMarquee items={marqueeItems} />
      </div>
    </section>
  );
}
