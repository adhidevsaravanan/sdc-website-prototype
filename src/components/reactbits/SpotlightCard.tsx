import { useState, type MouseEvent, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Aceternity spotlight idea rebuilt as a square crosshair: two hairlines
 * follow the pointer and stop at the cursor. No blur, no radial glow.
 */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setPosition(null)}
      className={`spotlight-card ${className}`}
    >
      {position && (
        <span aria-hidden="true">
          <span
            className="pointer-events-none absolute left-0 top-0 h-px bg-accent/60"
            style={{ width: `${position.x}px` }}
          />
          <span
            className="pointer-events-none absolute left-0 top-0 w-px bg-accent/60"
            style={{ height: `${position.y}px` }}
          />
          <span
            className="pointer-events-none absolute h-2.5 w-2.5 border border-accent"
            style={{ left: `${position.x - 5}px`, top: `${position.y - 5}px` }}
          />
        </span>
      )}
      {children}
    </div>
  );
}
