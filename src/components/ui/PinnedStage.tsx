import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { clsx } from 'clsx';

interface PinnedStageProps {
  id?: string;
  className?: string;
  innerClassName?: string;
  height?: string;
  children: ReactNode | ((progress: number) => ReactNode);
}

/** GSAP-style pinned stage driven by native sticky positioning and scroll progress. */
export function PinnedStage({
  id,
  className = '',
  innerClassName = '',
  height = '220vh',
  children,
}: PinnedStageProps) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
  );
  const reducedMotion = useReducedMotion();
  const staticStage = Boolean(reducedMotion) || isMobile;
  const progress = staticStage ? 1 : scrollProgress;

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const onChange = () => setIsMobile(query.matches);
    onChange();
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (staticStage) return;

    let frame = 0;
    let last = -1;

    const update = () => {
      frame = 0;
      const el = outer.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight);
      const next = Math.min(1, Math.max(0, -rect.top / distance));
      if (Math.abs(next - last) < 0.001) return;
      last = next;
      setScrollProgress(next);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [staticStage]);

  return (
    <div
      ref={outer}
      id={id}
      className={clsx('th-pin', className)}
      style={{ '--pin-height': height } as CSSProperties}
    >
      <div
        ref={inner}
        className={clsx('th-pin-inner', innerClassName)}
        style={{ '--pin-progress': progress.toFixed(3) } as CSSProperties}
      >
        {typeof children === 'function' ? children(progress) : children}
      </div>
    </div>
  );
}
