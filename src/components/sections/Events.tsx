import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { useEvents } from '../../hooks/useEvents';
import { EventModal } from '../modals/EventModal';
import type { Event } from '../../types';
import { clsx } from 'clsx';

type Tab = 'all' | 'upcoming' | 'past';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

function isPast(dateStr: string) {
  return new Date(dateStr) < new Date();
}

export function Events() {
  const { events, upcoming, past } = useEvents();
  const [tab, setTab] = useState<Tab>('all');
  const [selected, setSelected] = useState<Event | null>(null);

  const displayed = tab === 'all' ? events : tab === 'upcoming' ? upcoming : past;

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: events.length },
    { key: 'upcoming', label: 'Upcoming', count: upcoming.length },
    { key: 'past', label: 'Past', count: past.length },
  ];

  return (
    <section id="events" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="section-container">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/50 text-xs font-medium mb-4">
            Events
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5">
            Events that{' '}
            <span className="gradient-text">shape builders</span>
          </h2>
          <p className="text-white/55 max-w-xl mx-auto text-base text-balance">
            Hackathons, coding battles, workshops, and more — every event is a step toward becoming a better engineer.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-white/[0.03]">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={clsx(
                  'px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2',
                  tab === t.key
                    ? 'bg-accent-600 text-white shadow-lg shadow-accent-600/25'
                    : 'text-white/50 hover:text-white',
                )}
              >
                {t.label}
                <span className={clsx(
                  'text-xs px-1.5 py-0.5 rounded-full',
                  tab === t.key ? 'bg-white/20' : 'bg-white/10',
                )}>
                  {t.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayed.map((event, i) => (
            <motion.div
              key={event._id || event.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <button
                onClick={() => setSelected(event)}
                className="w-full text-left group relative p-5 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06] transition-all duration-300"
              >
                {/* Past/Upcoming badge */}
                <div className="flex items-start justify-between mb-4">
                  <span className={clsx(
                    'px-2 py-0.5 rounded-full text-xs font-medium',
                    isPast(event.date)
                      ? 'bg-white/8 text-white/40'
                      : 'bg-green-500/15 text-green-400',
                  )}>
                    {isPast(event.date) ? 'Past' : 'Upcoming'}
                  </span>
                  <ArrowRight size={14} className="text-white/20 group-hover:text-accent-400 group-hover:translate-x-0.5 transition-all duration-200" />
                </div>

                <h3 className="text-white font-semibold text-sm leading-snug mb-3 group-hover:text-accent-300 transition-colors duration-200">
                  {event.title}
                </h3>

                <p className="text-white/45 text-xs leading-relaxed mb-4 line-clamp-2">
                  {event.description}
                </p>

                <div className="flex items-center gap-1.5 text-white/35 text-xs">
                  <Calendar size={11} />
                  <span>{formatDate(event.date)}</span>
                </div>

                {/* Tags */}
                {event.tags && event.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {event.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-full bg-accent-600/15 text-accent-400 text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <EventModal event={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
