interface InfiniteMarqueeProps {
  items: readonly string[];
  reverse?: boolean;
  className?: string;
}

/** React Bits / Magic UI marquee reduced to a square, sans-serif ticker. */
export function InfiniteMarquee({ items, reverse = false, className = '' }: InfiniteMarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className={`marquee-pause relative overflow-hidden ${className}`}>
      <div
        className="marquee-track flex w-max items-center"
        style={{ animationDirection: reverse ? 'reverse' : 'normal', willChange: 'transform' }}
      >
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-6 whitespace-nowrap px-6">
            <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.2em] text-muted">{item}</span>
            <span className="h-1.5 w-1.5 flex-none bg-accent/60" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
