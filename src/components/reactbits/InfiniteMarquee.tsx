interface InfiniteMarqueeProps {
  items: string[];
  speed?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  separator?: string;
}

export function InfiniteMarquee({
  items,
  reverse = false,
  className = '',
  itemClassName = '',
  separator = '·',
}: InfiniteMarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden relative ${className}`}>
      <div
        className={`flex gap-8 w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ willChange: 'transform' }}
      >
        {doubled.map((item, i) => (
          <span key={i} className={`flex items-center gap-8 whitespace-nowrap ${itemClassName}`}>
            {item}
            <span className="text-accent-500 opacity-60">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
