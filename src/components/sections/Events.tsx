import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { useEvents } from '../../hooks/useEvents';
import { EventModal } from '../modals/EventModal';
import { SectionHeading } from '../layout/SectionHeading';
import type { Event } from '../../types';

type Tab = 'all' | 'upcoming' | 'past';

const communityLink = 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH';

function dateParts(dateStr: string) {
  const date = new Date(dateStr);
  return {
    day: date.toLocaleDateString('en-IN', { day: '2-digit' }),
    month: date.toLocaleDateString('en-IN', { month: 'short' }).toUpperCase(),
    year: date.getFullYear(),
  };
}

function isPast(dateStr: string) {
  return new Date(dateStr) < new Date();
}

function hasUsableImage(event: Event) {
  return Boolean(event.image) && !event.image?.includes('logo.png');
}

export function Events() {
  const { events, upcoming, past } = useEvents();
  const [tab, setTab] = useState<Tab>('all');
  const [selected, setSelected] = useState<Event | null>(null);

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: events.length },
    ...(upcoming.length ? [{ key: 'upcoming' as const, label: 'Upcoming', count: upcoming.length }] : []),
    { key: 'past', label: 'Archive', count: past.length },
  ];

  const displayed = tab === 'past' ? past : tab === 'upcoming' ? upcoming : events;

  return (
    <section id="events" className="section-block border-y border-line/10 bg-surface">
      <div className="container-page">
        <SectionHeading
          variant="split"
          eyebrow="03 / Events"
          title={
            <>
              Things we actually did<span className="text-brand-text">.</span>
            </>
          }
          intro="Hackathons, contests, workshops and the occasional meme contest. Every one of them started with someone saying ‘let’s try this’."
        />

        <div className="mt-10 flex flex-wrap items-center gap-6 border-b border-line/15">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              aria-current={tab === t.key ? 'true' : undefined}
              className={clsx(
                'relative flex items-baseline gap-2 pb-3 text-sm font-semibold transition-colors',
                tab === t.key ? 'text-ink' : 'text-muted hover:text-ink',
              )}
            >
              {t.label}
              <span className="font-mono text-[10px] text-brand-text">{String(t.count).padStart(2, '0')}</span>
              <span
                className={clsx(
                  'absolute inset-x-0 -bottom-px h-[2px] origin-left bg-brand-violet transition-transform duration-300',
                  tab === t.key ? 'scale-x-100' : 'scale-x-0',
                )}
              />
            </button>
          ))}
        </div>

        {tab !== 'past' && upcoming.length === 0 && (
          <a
            href={communityLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 flex flex-col gap-3 border border-brand-violet/30 bg-brand-violet/5 p-5 transition-colors hover:bg-brand-violet/10 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="eyebrow !text-brand-text">Next up</p>
              <p className="mt-1.5 text-sm font-medium text-ink">
                Nothing on the calendar right now — announcements land in our WhatsApp group first.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-text">
              Get the heads up <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </a>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((event, i) => {
            const { day, month, year } = dateParts(event.date);
            const pastEvent = isPast(event.date);
            return (
              <motion.div
                key={event._id || event.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.3), duration: 0.4 }}
              >
                <button
                  onClick={() => setSelected(event)}
                  className={clsx(
                    'group flex h-full w-full flex-col border border-line/15 bg-canvas text-left transition-colors duration-300 hover:border-brand-violet/60',
                    pastEvent && 'opacity-85 hover:opacity-100',
                  )}
                >
                  {hasUsableImage(event) ? (
                    <div className="image-hover relative aspect-[16/8]">
                      <img
                        src={event.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="halftone relative flex aspect-[16/8] items-end justify-between overflow-hidden bg-surface-2 px-5 pb-4">
                      <span className="font-display text-5xl font-bold leading-none text-line/25">
                        {event.title.slice(0, 1)}
                      </span>
                      <span className="chip">SDC / CIT</span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-3xl font-bold leading-none">{day}</span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                          {month} {year}
                        </span>
                      </div>
                      <span className={clsx('chip', !pastEvent && '!border-brand-violet/40 !text-brand-text')}>
                        {pastEvent ? 'Archive' : 'Upcoming'}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug tracking-tight">
                      {event.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                      {event.description}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
                      {event.tags?.slice(0, 3).map(tag => (
                        <span key={tag} className="chip !px-2 !py-0.5">{tag}</span>
                      ))}
                      <ArrowUpRight
                        size={15}
                        className="ml-auto text-brand-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <EventModal event={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
