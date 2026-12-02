import { clsx } from 'clsx';

type Tone = 'yellow' | 'pink' | 'lime' | 'dark';

interface MarqueeStripProps {
  items: readonly string[];
  tone?: Tone;
  fast?: boolean;
  reverse?: boolean;
  className?: string;
  font?: 'display' | 'pixel' | 'hand' | 'serif';
}

const tones: Record<Tone, string> = {
  yellow: 'th-band-yellow',
  pink: 'th-band-pink',
  lime: 'th-band-lime',
  dark: 'th-band-dark',
};

const fonts = {
  display: 'font-display text-lg uppercase tracking-[0.04em] sm:text-xl',
  pixel: 'th-pixel text-sm',
  hand: 'font-hand text-2xl',
  serif: 'font-serif text-xl italic',
};

/** Solid-colour TinkerHub-style ticker bands with hover pause. */
export function MarqueeStrip({
  items,
  tone = 'yellow',
  fast = false,
  reverse = false,
  className = '',
  font = 'display',
}: MarqueeStripProps) {
  const doubled = [...items, ...items];
  const track = fast ? 'marquee-track-fast' : 'marquee-track';

  return (
    <div className={clsx('marquee-pause overflow-hidden', tones[tone], className)}>
      <div
        className={clsx(track, 'flex w-max items-center py-2')}
        style={{ animationDirection: reverse ? 'reverse' : 'normal', willChange: 'transform' }}
      >
        {doubled.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center whitespace-nowrap">
            <span className={clsx('px-5 sm:px-8', fonts[font])}>{item}</span>
            <span className="text-lg leading-none" aria-hidden="true">
              ✳
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
