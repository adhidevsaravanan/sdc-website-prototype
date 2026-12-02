import { clsx } from 'clsx';
import { tracksData } from '../../data/tracksData';
import { CardCarousel } from '../ui/Carousels';
import type { PillarSlide } from '../ui/Carousels';
import { FlipText } from '../ui/FlipText';
import { MarqueeStrip } from '../ui/MarqueeStrip';
import { PinnedStage } from '../ui/PinnedStage';

const pillars = [
  {
    number: '01',
    label: 'Learn out loud',
    title: 'Workshops that start with a question',
    description: tracksData[2].description,
    tag: 'Workshops',
  },
  {
    number: '02',
    label: 'Build together',
    title: 'Hackathons that end with a demo',
    description: tracksData[0].description,
    tag: 'Hackathons',
  },
  {
    number: '03',
    label: 'Practice under pressure',
    title: 'Contests that sharpen the basics',
    description: tracksData[1].description,
    tag: 'Coding contests',
  },
  {
    number: '04',
    label: 'Pay it forward',
    title: 'Mentors who were once in this room',
    description: tracksData[4].description,
    tag: 'Mentorship',
  },
] as const;

const pillarSlides: PillarSlide[] = pillars.map(({ label, title, description, tag }) => ({
  label,
  title,
  description,
  tag,
}));

const progressLabels = ['learning', 'building', 'practice', 'paying it forward'];

export function Vision() {
  return (
    <section className="border-y-2 border-line">
      <PinnedStage id="pillars" height="240vh" innerClassName="th-sky">
        {progress => {
          const active = Math.min(pillars.length - 1, Math.floor(progress * pillars.length));
          return (
            <div className="container-page flex h-full flex-col justify-center gap-8 py-24 sm:py-28">
              <div className="flex flex-wrap items-end justify-between gap-8">
                <div className="min-w-0">
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className="th-sticker">01 / Foundation</span>
                    <span className="th-pixel text-xs text-muted">Our four pillars</span>
                  </div>
                  <h2 className="th-display text-[clamp(3.2rem,9vw,8rem)]">
                    THAT GUIDE <span className="font-serif normal-case text-muted">us.</span>
                  </h2>
                </div>
                <div className="w-full max-w-sm lg:pb-2">
                  <p className="th-note rotate-[-2deg]">the space between curiosity &amp; code</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="h-2 flex-1 border-2 border-line bg-surface">
                      <div
                        className="h-full bg-accent transition-[width] duration-150"
                        style={{ width: `${Math.round(progress * 100)}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] text-muted">
                      {String(active + 1).padStart(2, '0')}/04
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {pillars.map((pillar, index) => {
                  const reveal = Math.min(1, Math.max(0, progress * pillars.length - index));
                  const isActive = index === active;
                  return (
                    <article
                      key={pillar.number}
                      className={clsx(
                        'th-card th-paper flex min-h-[280px] flex-col justify-between p-5 transition-shadow duration-300',
                        isActive && 'shadow-[6px_6px_0_#000]',
                      )}
                      style={{
                        transform: `translateY(${(1 - reveal) * 36}px) rotate(${(index % 2 ? 1 : -1) * (2 - reveal * 2)}deg)`,
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={clsx(
                            'th-sticker',
                            index % 3 === 0 ? 'th-sticker-lime' : index % 3 === 1 ? 'th-sticker-pink' : '',
                          )}
                        >
                          {pillar.number}
                        </span>
                        <span className="th-pixel text-right text-xs text-muted">{pillar.tag}</span>
                      </div>
                      <div>
                        <h3 className="font-display text-3xl uppercase leading-none">
                          {pillar.label}
                        </h3>
                        <p className="mt-3 font-serif text-2xl italic leading-none">
                          {pillar.title}
                        </p>
                        <p className="mt-4 border-t-2 border-line pt-3 text-sm leading-relaxed text-muted">
                          {pillar.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Scroll to unfold · {progressLabels[active]}
                </p>
                <FlipText first="show up" second="build together" className="text-accent" />
              </div>
            </div>
          );
        }}
      </PinnedStage>

      <div className="container-page py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="th-pixel text-xs text-muted">Four pillars / in detail</p>
            <p className="mt-3 font-serif text-4xl italic leading-none sm:text-5xl">
              what we keep coming back to<span className="text-accent">.</span>
            </p>
          </div>
          <span className="th-sticker th-sticker-lime">Hover to pause</span>
        </div>
        <CardCarousel items={pillarSlides} className="mt-10" />
      </div>

      <MarqueeStrip
        tone="yellow"
        font="display"
        reverse
        items={['Learn out loud', 'Build together', 'Pay it forward']}
        className="border-y-2 border-line"
      />
    </section>
  );
}
