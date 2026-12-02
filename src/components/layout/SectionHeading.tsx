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
          <div className="mb-4 flex flex-wrap items-center gap-3">
            {index && <span className="th-sticker">{index}</span>}
            <span className="th-pixel text-xs text-muted">{eyebrow}</span>
          </div>
          <h2 className="th-display text-[clamp(2.8rem,6vw,5.5rem)]">
            <TextReveal>{title}</TextReveal>
          </h2>
        </div>
        {intro && (
          <p className="th-note max-w-sm border-l-2 border-line pl-5 text-muted lg:pb-2">
            {intro}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={clsx('grid gap-8 lg:grid-cols-12', className)}>
      <div className="lg:col-span-8">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          {index && <span className="th-sticker th-sticker-pink">{index}</span>}
          <span className="th-pixel text-xs text-muted">{eyebrow}</span>
        </div>
        <h2 className="font-serif text-[clamp(2.8rem,6vw,5.5rem)] italic lowercase leading-[0.95] tracking-[-0.02em]">
          <TextReveal>{title}</TextReveal>
        </h2>
      </div>
      {intro && (
        <div className="lg:col-span-4 lg:self-end">
          <div className="th-rule mb-5" />
          <p className="max-w-sm text-sm leading-relaxed text-muted">{intro}</p>
        </div>
      )}
    </div>
  );
}
