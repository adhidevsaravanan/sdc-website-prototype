import type { ReactNode } from 'react';

interface TextRevealProps {
  children: ReactNode;
  className?: string;
}

/** Magic UI "Text Reveal" reduced to a square mask wrapper around any heading. */
export function TextReveal({ children, className = '' }: TextRevealProps) {
  return (
    <span className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}>
      <span className="block">{children}</span>
    </span>
  );
}
