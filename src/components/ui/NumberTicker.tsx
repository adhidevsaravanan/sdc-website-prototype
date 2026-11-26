import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface NumberTickerProps {
  value: number;
  className?: string;
  duration?: number;
  minDigits?: number;
}

/**
 * Magic UI "Number Ticker" pattern. Uses timers rather than animation frames
 * so the final value always lands, even when frames are throttled.
 */
export function NumberTicker({
  value,
  className = '',
  duration = 1.1,
  minDigits = 2,
}: NumberTickerProps) {
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const steps = 12;
    let step = 0;
    let timer = 0;

    const advance = () => {
      step += 1;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      setDisplay(Math.round(value * eased));
      if (step < steps) timer = window.setTimeout(advance, (duration * 1000) / steps);
    };

    timer = window.setTimeout(advance, 0);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, value, duration]);

  const shown = reducedMotion ? value : display;

  return (
    <span className={`number-ticker ${className}`}>
      {String(shown).padStart(minDigits, '0')}
    </span>
  );
}
