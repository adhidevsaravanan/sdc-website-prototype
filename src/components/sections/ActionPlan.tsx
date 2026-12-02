import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { clsx } from 'clsx';
import { MarqueeStrip } from '../ui/MarqueeStrip';
import { PinnedStage } from '../ui/PinnedStage';

const steps = [
  {
    number: '01',
    title: 'Learn & lead',
    body: 'Peer-driven learning stations and mentor-guided projects.',
    meta: 'Workshops · Webinars',
    tone: 'th-sticker-lime',
  },
  {
    number: '02',
    title: 'Build & innovate',
    body: 'Turn ideas into working demos at hackathons and sprints.',
    meta: 'Hackathons · Design contests',
    tone: 'th-sticker-pink',
  },
  {
    number: '03',
    title: 'Connect & grow',
    body: 'Meet people who have done the work and hear what comes next.',
    meta: 'Mentorship · Career guidance',
    tone: '',
  },
  {
    number: '04',
    title: 'Practice on purpose',
    body: 'Timed contests and interview prep that sharpen the basics.',
    meta: 'Coding contests · Interview prep',
    tone: 'th-sticker-lime',
  },
  {
    number: '05',
    title: 'Pay it forward',
    body: 'Come back as a mentor, reviewer or helper for the next batch.',
    meta: 'Community · Alumni',
    tone: 'th-sticker-pink',
  },
] as const;

export function ActionPlan() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActive(current => (current + 1) % steps.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  return (
    <section id="plan" className="border-y-2 border-line bg-black text-white">
      <PinnedStage height="260vh" innerClassName="bg-black text-white marquee-pause">
        {progress => (
          <div className="container-page flex h-full flex-col justify-center gap-8 py-24 sm:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="th-pixel text-xs text-accent">04 / Action plan · here is how we bring it to life</p>
                <h2 className="mt-4 th-display text-[clamp(3.4rem,10vw,9rem)]">
                  ACTION PLAN<span className="text-accent">.</span>
                </h2>
              </div>
              <p className="max-w-xs font-serif text-3xl italic text-white/70 sm:text-4xl">
                a loop, not a checklist.
              </p>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div
                className="relative mx-auto aspect-square w-full max-w-[360px]"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocusCapture={() => setPaused(true)}
                onBlurCapture={event => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
                }}
              >
                <div
                  className="absolute inset-[8%] border-2 border-white/15"
                  style={{ transform: `rotate(${progress * 120}deg)` }}
                />
                <div className="absolute inset-[24%] border-2 border-white/10" />

                {steps.map((step, index) => {
                  const angle = (index / steps.length) * Math.PI * 2 - Math.PI / 2;
                  const x = 50 + Math.cos(angle) * 39;
                  const y = 50 + Math.sin(angle) * 39;
                  const isActive = index === active;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-current={isActive ? 'true' : undefined}
                      className={clsx(
                        'th-card th-paper absolute flex w-32 flex-col items-center gap-1 border-2 p-2 text-center transition-[background-color,color,box-shadow] duration-300 sm:w-36',
                        isActive ? 'bg-accent text-black shadow-[5px_5px_0_#fff]' : 'text-ink',
                      )}
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: `translate(-50%, -50%) rotate(${(index % 2 ? 1 : -1) * 3}deg)`,
                        zIndex: isActive ? 10 : 1,
                      }}
                    >
                      <span className={clsx('th-sticker', step.tone)}>{step.number}</span>
                      <span className="font-display text-sm uppercase leading-none sm:text-base">
                        {step.title}
                      </span>
                    </button>
                  );
                })}

                <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-accent bg-black text-center">
                  <span className="th-pixel text-xs leading-tight text-accent">SDC<br />/ CIT</span>
                </div>
              </div>

              <div>
                <p className="th-pixel text-xs text-accent">
                  Step {String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                </p>
                <h3 className="mt-5 font-display text-5xl uppercase leading-none sm:text-7xl">
                  {steps[active].title}
                </h3>
                <p className="mt-6 max-w-lg font-serif text-3xl italic leading-tight text-white/80 sm:text-4xl">
                  {steps[active].body}
                </p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                  {steps[active].meta}
                </p>
                <div className="mt-9 flex flex-wrap gap-2">
                  {steps.map((step, index) => (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`Show step ${step.number}: ${step.title}`}
                      className={clsx(
                        'h-3 w-8 border-2 border-white/40 transition-colors',
                        index === active ? 'bg-accent' : 'bg-transparent hover:bg-white/20',
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-[3px] flex-1 bg-white/20">
                <div
                  className="h-full bg-accent transition-[width] duration-150"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                Scroll to move through the plan
              </span>
            </div>
          </div>
        )}
      </PinnedStage>

      <MarqueeStrip
        tone="lime"
        font="display"
        items={['Show up', 'Build something', 'Bring someone else along']}
        className="border-t-2 border-line"
      />
    </section>
  );
}
