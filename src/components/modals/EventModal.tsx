import { X, ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { useDialog } from '../../hooks/useDialog';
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
  const dialogRef = useDialog<HTMLDivElement>(Boolean(event), onClose);

  if (!event) return null;

  const hasImage = Boolean(event.image) && !event.image?.includes('logo.png');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose} role="presentation">
      <div className="absolute inset-0 bg-black/80" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={event.title}
        tabIndex={-1}
        className="th-card th-paper relative max-h-[90vh] w-full max-w-lg overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border-2 border-line bg-canvas text-ink transition-colors hover:bg-accent hover:text-black"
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
            {event.tags?.map((tag, index) => (
              <span
                key={tag}
                className={clsx(
                  'th-sticker',
                  index % 2 === 0 ? 'th-sticker-purple' : 'th-sticker-green',
                )}
              >
                {tag}
              </span>
            ))}
          </div>
          <h2 className="mt-5 font-serif text-4xl italic leading-none sm:text-5xl">{event.title}</h2>
          <p className="mt-3 font-mono text-[13px] uppercase tracking-[0.14em] text-accent">
            {formatDate(event.date)}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted">{event.description}</p>

          <div className="th-info-callout mt-5">
            <span
              className="th-spin-square-slow h-3.5 w-3.5 flex-none border-2 border-current border-t-transparent"
              aria-hidden="true"
            />
            <span>
              {formatDate(event.date)} · {event.registerLink ? 'Registration link available' : 'In the archive'}
            </span>
          </div>

          <div className="mt-6 border-y-2 border-line/20 px-1 py-2">
            <div className="th-detail-row">
              <span className="text-muted">Date</span>
              <span className="text-right text-ink">{formatDate(event.date)}</span>
            </div>
            <div className="th-detail-row">
              <span className="text-muted">Tags</span>
              <span className="text-right text-ink">
                {event.tags?.length ? event.tags.join(' / ') : 'SDC / CIT'}
              </span>
            </div>
            <div className="th-detail-row">
              <span className="text-muted">Status</span>
              <span className="text-right text-ink">
                {event.registerLink ? 'Registration link' : 'In the archive'}
              </span>
            </div>
          </div>

          {event.registerLink ? (
            <a
              href={event.registerLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7 w-full"
            >
              <span
                className="th-spin-square h-3.5 w-3.5 border-2 border-current border-t-transparent"
                aria-hidden="true"
              />
              Register now <ArrowUpRight size={15} />
            </a>
          ) : (
            <div className="mt-7 border-t-2 border-line pt-5 font-mono text-[13px] uppercase tracking-[0.14em] text-muted">
              This one's in the archive
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
