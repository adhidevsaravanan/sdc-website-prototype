import { useEffect } from 'react';
import { X, Calendar, ExternalLink, Tag } from 'lucide-react';
import type { Event } from '../../types';

interface EventModalProps {
  event: Event | null;
  onClose: () => void;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'long', year: 'numeric',
  });
}

export function EventModal({ event, onClose }: EventModalProps) {
  useEffect(() => {
    if (!event) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg glass rounded-2xl p-6 shadow-2xl shadow-black/50 animate-fade-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
        >
          <X size={16} />
        </button>

        {/* Image */}
        {event.image && event.image !== 'https://sdccit.vercel.app/assets/img/logo.png' && (
          <div className="w-full h-40 rounded-xl overflow-hidden mb-5 bg-white/5">
            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Tags */}
        {event.tags && event.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {event.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-600/20 text-accent-300 text-xs font-medium">
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h2 className="text-xl font-bold text-white mb-2">{event.title}</h2>

        {/* Date */}
        <div className="flex items-center gap-2 text-white/50 text-sm mb-4">
          <Calendar size={14} />
          <span>{formatDate(event.date)}</span>
        </div>

        {/* Description */}
        <p className="text-white/70 text-sm leading-relaxed mb-5">{event.description}</p>

        {/* CTA */}
        {event.registerLink ? (
          <a
            href={event.registerLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full justify-center"
          >
            Register Now
            <ExternalLink size={14} />
          </a>
        ) : (
          <div className="text-center text-white/30 text-xs py-2">Registration closed</div>
        )}
      </div>
    </div>
  );
}
