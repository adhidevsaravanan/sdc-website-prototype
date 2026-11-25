import type React from 'react';
import { useRef, type ReactNode, type MouseEvent } from 'react';

interface MagnetButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
}

export function MagnetButton({
  children,
  className = '',
  strength = 0.4,
  onClick,
  as: Tag = 'button',
  href,
  target,
  rel,
  type = 'button',
}: MagnetButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate(0px, 0px)';
    }
  };

  const sharedProps = {
    ref,
    onMouseMove: handleMouseMove as React.MouseEventHandler,
    onMouseLeave: handleMouseLeave,
    onClick,
    className: `transition-transform duration-300 ease-out ${className}`,
  };

  if (Tag === 'a') {
    return (
      <a {...sharedProps} href={href} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <button {...sharedProps} type={type}>
      {children}
    </button>
  );
}
