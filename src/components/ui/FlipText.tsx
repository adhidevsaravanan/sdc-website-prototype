import { clsx } from 'clsx';

interface FlipTextProps {
  first: string;
  second: string;
  className?: string;
}

/** Two stacked labels that flip on the X axis, as in TinkerHub's header. */
export function FlipText({ first, second, className = '' }: FlipTextProps) {
  return (
    <span className={clsx('flip-container', className)}>
      <span className="flip-text flip-text-one" aria-hidden="true">
        {first}
      </span>
      <span className="flip-text flip-text-two" aria-hidden="true">
        {second}
      </span>
      <span className="sr-only">{first}</span>
    </span>
  );
}
