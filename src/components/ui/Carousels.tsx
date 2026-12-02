import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';

export interface PillarSlide {
  label: string;
  title: string;
  description: string;
  tag: string;
}

export interface StorySlide {
  image: string;
  kicker: string;
  title: string;
  meta: string;
  body: string;
}

function useAutoplay(length: number, paused: boolean, interval = 4500) {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (paused || reducedMotion || length < 2) return;
    const timer = window.setInterval(() => {
      setActive(current => (current + 1) % length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [length, paused, reducedMotion, interval]);

  return [active, setActive] as const;
}

interface CarouselControlsProps {
  active: number;
  length: number;
  onPrev: () => void;
  onNext: () => void;
  label: string;
}

function CarouselControls({ active, length, onPrev, onNext, label }: CarouselControlsProps) {
  return (
    <div className="mt-5 flex items-center justify-center gap-3">
      <button
        type="button"
        onClick={onPrev}
        aria-label={`Previous ${label}`}
        className="flex h-10 w-10 items-center justify-center border-2 border-line bg-surface text-ink transition-colors hover:bg-accent hover:text-black"
      >
        <ArrowLeft size={16} />
      </button>
      <span className="min-w-16 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        {String(active + 1).padStart(2, '0')} / {String(length).padStart(2, '0')}
      </span>
      <button
        type="button"
        onClick={onNext}
        aria-label={`Next ${label}`}
        className="flex h-10 w-10 items-center justify-center border-2 border-line bg-surface text-ink transition-colors hover:bg-accent hover:text-black"
      >
        <ArrowRight size={16} />
      </button>
    </div>
  );
}

interface CardCarouselProps {
  items: readonly PillarSlide[];
  className?: string;
}

/** TinkerHub's 3D card swiper, rebuilt with CSS transforms and square paper cards. */
export function CardCarousel({ items, className = '' }: CardCarouselProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const [active, setActive] = useAutoplay(items.length, paused);

  const move = (direction: number) =>
    setActive(current => (current + direction + items.length) % items.length);

  return (
    <div
      className={clsx('marquee-pause', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label="SDC pillars"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          move(-1);
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          move(1);
        }
      }}
    >
      <div className="th-carousel-viewport relative mx-auto h-[360px] max-w-2xl sm:h-[380px]">
        {items.map((item, index) => {
          let offset = (index - active + items.length) % items.length;
          if (offset > items.length / 2) offset -= items.length;
          const distance = Math.abs(offset);
          return (
            <article
              key={item.title}
              aria-hidden={distance > 1}
              className="th-card th-paper th-carousel-slide absolute left-1/2 top-1/2 flex h-60 w-64 flex-col justify-between p-5 sm:h-72 sm:w-80"
              style={{
                transform: `translate(-50%, -50%) translate3d(${offset * 52}%, ${distance * 12}px, ${-distance * 110}px) rotateZ(${offset * 3}deg) scale(${1 - distance * 0.06})`,
                zIndex: items.length - distance,
                opacity: distance > 1 ? 0.3 : 1,
                pointerEvents: distance > 1 ? 'none' : 'auto',
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <span className={clsx('th-sticker', index % 2 === 0 ? 'th-sticker-lime' : 'th-sticker-pink')}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="th-pixel text-xs text-muted">{item.tag}</span>
              </div>
              <div>
                <h3 className="font-serif text-3xl italic leading-none sm:text-4xl">{item.title}</h3>
                <p className="mt-4 border-t-2 border-line pt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
              <p className="th-note mt-4 text-muted">{item.label}</p>
            </article>
          );
        })}
      </div>
      <CarouselControls
        active={active}
        length={items.length}
        onPrev={() => move(-1)}
        onNext={() => move(1)}
        label="pillar"
      />
    </div>
  );
}

interface StoryCarouselProps {
  items: readonly StorySlide[];
  className?: string;
}

/** Full-width story slides, echoing TinkerHub's learning-story carousel. */
export function StoryCarousel({ items, className = '' }: StoryCarouselProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const [active, setActive] = useAutoplay(items.length, paused, 5200);

  const move = (direction: number) =>
    setActive(current => (current + direction + items.length) % items.length);

  return (
    <div
      className={clsx('marquee-pause', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label="SDC stories"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          move(-1);
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          move(1);
        }
      }}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,0.75,0.25,1)]"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {items.map((item, index) => (
            <article
              key={item.title}
              aria-hidden={index !== active}
              className="grid w-full flex-none gap-0 md:grid-cols-2"
            >
              <div className="image-hover relative aspect-[4/3] border-2 border-line md:aspect-auto md:min-h-[360px]">
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="th-card th-paper flex flex-col justify-between border-l-0 p-6 sm:p-9 md:min-h-[360px]">
                <div>
                  <p className="th-pixel text-xs text-muted">{item.kicker}</p>
                  <p className="mt-4 font-serif text-4xl italic leading-none sm:text-5xl">
                    {item.title}
                  </p>
                  <p className="mt-5 border-t-2 border-line pt-4 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {item.meta}
                  </span>
                  <span className="th-sticker">{String(index + 1).padStart(2, '0')}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <CarouselControls
        active={active}
        length={items.length}
        onPrev={() => move(-1)}
        onNext={() => move(1)}
        label="story"
      />
    </div>
  );
}
