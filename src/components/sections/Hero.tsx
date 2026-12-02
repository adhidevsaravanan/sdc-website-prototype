import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { useEvents } from '../../hooks/useEvents';
import { useMembers } from '../../hooks/useMembers';
import { tracksData } from '../../data/tracksData';
import { MagnetButton } from '../reactbits/MagnetButton';
import { MarqueeStrip } from '../ui/MarqueeStrip';
import { NumberTicker } from '../ui/NumberTicker';
import { asset } from '../../utils/assets';

const communityLink = 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH';

export function Hero() {
  const { events } = useEvents();
  const { members } = useMembers();
  const stats = [
    { value: events.length, label: 'Events archived' },
    { value: tracksData.length, label: 'Focus areas' },
    { value: members.length, label: 'Core team' },
  ];

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="container-page relative pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <img src={asset('/assets/logo.png')} alt="" className="h-9 w-auto" />
              <span className="th-sticker th-sticker-pink">EST. 2025</span>
              <span className="font-hand text-2xl leading-none text-muted sm:text-3xl">
                a place to learn out loud
              </span>
            </div>

            <p className="th-pixel mb-4 text-xs text-muted sm:text-sm">THE SPACE BETWEEN</p>
            <h1 className="th-display text-[clamp(4.2rem,13vw,10rem)]">
              <span className="block">LEARN</span>
              <span className="flex flex-wrap items-center gap-x-5">
                <span className="th-amp text-[clamp(4rem,11vw,8rem)] leading-[0.8]">&amp;</span>
                <span className="block">BUILD</span>
              </span>
              <span className="block font-serif text-[clamp(2.8rem,7vw,5.5rem)] normal-case tracking-normal text-muted">
                together.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
              Student Developers Cell at Coimbatore Institute of Technology. We run hackathons,
              workshops and long conversations that turn ideas into working software.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagnetButton onClick={() => scrollTo('#events')} className="btn-primary">
                See what we do <ArrowUpRight size={16} className="th-arrow" />
              </MagnetButton>
              <MagnetButton
                href={communityLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Join the community <ArrowUpRight size={16} className="th-arrow" />
              </MagnetButton>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t-2 border-line pt-6 sm:gap-8">
              {stats.map((stat, i) => (
                <div key={stat.label} className={i === 1 ? 'th-tilt-left' : i === 2 ? 'th-tilt-right' : ''}>
                  <p
                    className="font-display text-4xl leading-none sm:text-6xl"
                    style={{ animation: 'th-number-pop 2.8s ease-in-out infinite' }}
                  >
                    <NumberTicker value={stat.value} />
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase leading-tight tracking-[0.1em] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
              <div className="th-card th-tilt-left">
                <div className="image-hover relative aspect-[4/5] border-b-2 border-line">
                  <img
                    src={asset('/assets/team-1.jpg')}
                    alt="SDC students at a campus event"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 bg-accent px-3 py-2 text-black">
                  <span className="th-pixel text-xs">SDC / CIT</span>
                  <span className="font-mono text-[11px]">11°N 76°E</span>
                </div>
              </div>

              <div className="th-card th-tilt-right absolute -bottom-10 -left-4 aspect-[4/3] w-1/2 border-4 border-canvas sm:-left-8">
                <img
                  src={asset('/assets/team-2.jpg')}
                  alt="SDC members collaborating"
                  className="h-full w-full object-cover"
                />
              </div>

              <span className="th-sticker th-sticker-lime absolute -right-2 -top-4 rotate-6">
                don&apos;t fly solo
              </span>
              <p className="th-note absolute -bottom-2 right-0 rotate-[-6deg] bg-surface px-2">
                skills pay the bills
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => scrollTo('#about')}
          className="mt-20 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
        >
          <ArrowDown size={14} className="th-arrow" /> Scroll to explore
        </button>
      </div>

      <MarqueeStrip
        tone="pink"
        font="hand"
        items={['don’t fly solo', 'be kind', 'skills pay the bills', 'coding is a superpower']}
      />
      <MarqueeStrip
        tone="yellow"
        font="display"
        fast
        reverse
        items={['Hackathons', 'Workshops', 'Coding contests', 'Mentorship', 'Design sprints', 'Community']}
      />
    </section>
  );
}
