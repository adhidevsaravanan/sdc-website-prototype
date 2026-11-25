import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { Event } from '../../types';

interface EventModalProps {
  event: Event | null;
  onClose: () => void;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function EventModal({ event, onClose }: EventModalProps) {
  useEffect(() => {
    if (!event) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [event, onClose]);

  if (!event) return null;

  const hasImage = Boolean(event.image) && !event.image?.includes('logo.png');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose} role="presentation">
      <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={event.title}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto border border-line/15 bg-surface shadow-2xl shadow-ink/25"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-line/20 bg-surface text-ink transition-colors hover:border-brand-violet"
          aria-label="Close event details"
        >
          <X size={16} />
        </button>

        {hasImage && (
          <div className="image-hover relative aspect-[16/7]">
            <img src={event.image} alt="" className="h-full w-full object-cover" />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {event.tags?.map(tag => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>
          <h2 className="display mt-4 text-3xl leading-tight sm:text-4xl">{event.title}</h2>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-text">
            {formatDate(event.date)}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted">{event.description}</p>

          {event.registerLink ? (
            <a
              href={event.registerLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7 w-full"
            >
              Register now <ArrowUpRight size={15} />
            </a>
          ) : (
            <div className="mt-7 border-t border-line/15 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              This one's in the archive
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
