import type { MouseEvent, ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

interface MagnetButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

/** React Bits magnet interaction, applied to square buttons and links. */
export function MagnetButton({
  children,
  className = '',
  strength = 0.22,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
}: MagnetButtonProps) {
  const reducedMotion = useReducedMotion();

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    event.currentTarget.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const handleLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = 'translate(0px, 0px)';
  };

  const shared = {
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    className: `transition-transform duration-300 ease-out ${className}`,
  };

  if (href) {
    return (
      <a {...shared} href={href} target={target} rel={rel} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button {...shared} type={type} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
