import type { MouseEvent, ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/** React Bits tilt reduced to a small, square-safe parallax shift. */
export function TiltedCard({ children, className = '', strength = 0.025 }: TiltedCardProps) {
  const reducedMotion = useReducedMotion();

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * strength;
    const y = (event.clientY - rect.top - rect.height / 2) * strength;
    event.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleLeave = (event: MouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.transform = 'translate(0px, 0px)';
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-300 ease-out will-change-transform border border-line/15 bg-surface ${className}`}
    >
      {children}
    </div>
  );
}
