import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import { TextReveal } from '../ui/TextReveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  index?: string;
  variant?: 'editorial' | 'split';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  index,
  variant = 'editorial',
  className = '',
}: SectionHeadingProps) {
  if (variant === 'split') {
    return (
      <div className={clsx('flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between', className)}>
        <div className="min-w-0">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <p className="eyebrow">{eyebrow}</p>
          </div>
          <h2 className="display text-[clamp(2.6rem,5.4vw,4.75rem)]">
            <TextReveal>{title}</TextReveal>
          </h2>
        </div>
        {intro && (
          <p className="max-w-sm border-l border-line/20 pl-5 text-sm leading-relaxed text-muted lg:pb-2">
            {intro}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={clsx('grid gap-8 lg:grid-cols-12', className)}>
      <div className="lg:col-span-8">
        <div className="mb-5 flex items-center gap-3">
          {index && <span className="font-mono text-xs text-accent">{index}</span>}
          <span className="h-px w-8 bg-accent" />
          <p className="eyebrow">{eyebrow}</p>
        </div>
        <h2 className="display text-[clamp(2.8rem,6vw,5.25rem)]">
          <TextReveal>{title}</TextReveal>
        </h2>
      </div>
      {intro && (
        <div className="lg:col-span-4 lg:self-end">
          <div className="rule mb-5" />
          <p className="max-w-sm text-sm leading-relaxed text-muted">{intro}</p>
        </div>
      )}
    </div>
  );
}
