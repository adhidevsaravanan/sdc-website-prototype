import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { clsx } from 'clsx';
import { useEvents } from '../../hooks/useEvents';
import { getEventTimestamp, TODAY_START } from '../../utils/dates';
import { EventModal } from '../modals/EventModal';
import { SectionHeading } from '../layout/SectionHeading';
import type { Event } from '../../types';

type Tab = 'all' | 'upcoming' | 'past';

const communityLink = 'https://chat.whatsapp.com/EKl8yJvsfxgG41yllfgRNH';
const tones = ['bg-accent', 'bg-pink', 'bg-lime', 'bg-purple'];

function dateParts(dateStr: string) {
  const date = new Date(dateStr);
  return {
    day: date.toLocaleDateString('en-IN', { day: '2-digit' }),
    month: date.toLocaleDateString('en-IN', { month: 'short' }).toUpperCase(),
    year: date.getFullYear(),
  };
}

function isPast(dateStr: string) {
  return getEventTimestamp(dateStr) < TODAY_START;
}

function hasUsableImage(event: Event) {
  return Boolean(event.image) && !event.image?.includes('logo.png');
}

export function Events() {
  const { events, upcoming, past, error } = useEvents();
  const [tab, setTab] = useState<Tab>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Event | null>(null);

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: events.length },
    ...(upcoming.length ? [{ key: 'upcoming' as const, label: 'Upcoming', count: upcoming.length }] : []),
    { key: 'past', label: 'Archive', count: past.length },
  ];

  const displayed = useMemo(() => {
    const base = tab === 'past' ? past : tab === 'upcoming' ? upcoming : events;
    const term = query.trim().toLowerCase();
    if (!term) return base;
    return base.filter(event =>
      [event.title, event.description, ...(event.tags ?? [])]
        .join(' ')
        .toLowerCase()
        .includes(term),
    );
  }, [tab, query, events, upcoming, past]);

  return (
    <section id="events" className="section-block border-y-2 border-line bg-surface/40">
      <div className="container-page">
        <SectionHeading
          variant="split"
          eyebrow="05 / Events"
          title={<>Things we actually did<span className="text-accent">.</span></>}
          intro="Hackathons, contests, workshops and the occasional meme contest. Every one of them started with someone saying ‘let’s try this’."
        />

        <div className="mt-10 flex flex-col gap-5 border-b-2 border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-6">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                aria-current={tab === t.key ? 'true' : undefined}
                className={clsx(
                  'relative flex items-baseline gap-2 pb-1 font-mono text-[12px] uppercase tracking-[0.14em] transition-colors',
                  tab === t.key ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                {t.label}
                <span className="text-accent">{String(t.count).padStart(2, '0')}</span>
                <span
                  className={clsx(
                    'absolute inset-x-0 -bottom-[21px] h-[3px] origin-left bg-accent transition-transform duration-300',
                    tab === t.key ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </button>
            ))}
          </div>
          <label className="flex h-10 w-full items-center gap-3 border-2 border-line bg-canvas px-3 sm:w-72">
            <Search size={15} className="flex-none text-muted" />
            <span className="sr-only">Search events</span>
            <input
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search events"
              className="w-full bg-transparent font-mono text-xs uppercase tracking-[0.08em] text-ink outline-none placeholder:text-muted/60"
            />
          </label>
        </div>

        {error && (
          <p role="status" className="th-note mt-8 text-sm text-muted">
            Live event updates are unavailable right now — showing the latest archive on record.
          </p>
        )}

        {tab !== 'past' && upcoming.length === 0 && (
          <a
            href={communityLink}
            target="_blank"
            rel="noopener noreferrer"
            className="th-card th-tilt-left group mt-8 flex flex-col gap-3 bg-pink p-5 text-black sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="th-pixel text-xs">Next up</p>
              <p className="mt-2 text-sm">
                Nothing on the calendar right now — announcements land in our WhatsApp group first.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.1em]">
              Get the heads up <ArrowUpRight size={14} className="th-arrow" />
            </span>
          </a>
        )}

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((event, index) => {
            const { day, month, year } = dateParts(event.date);
            const pastEvent = isPast(event.date);
            return (
              <button
                key={event._id || event.title}
                onClick={() => setSelected(event)}
                className={clsx(
                  'th-card th-paper group flex h-full w-full flex-col text-left transition-transform duration-200 hover:translate-y-[-4px]',
                  index % 2 === 0 ? 'th-tilt-left' : 'th-tilt-right',
                )}
              >
                {hasUsableImage(event) ? (
                  <div className="image-hover relative aspect-[16/8] border-b-2 border-line">
                    <img
                      src={event.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="halftone relative flex aspect-[16/8] items-end justify-between overflow-hidden border-b-2 border-line bg-surface-2 px-5 pb-4">
                    <span className="font-display text-6xl leading-none text-line/25">
                      {event.title.slice(0, 1)}
                    </span>
                    <span className="th-sticker">SDC / CIT</span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={clsx(
                          'flex h-12 w-12 flex-none items-center justify-center border-2 border-line font-display text-2xl leading-none',
                          tones[index % tones.length],
                          tones[index % tones.length] === 'bg-purple' ? 'text-white' : 'text-black',
                        )}
                      >
                        {day}
                      </span>
                      <span className="font-mono text-[11px] uppercase leading-tight tracking-[0.12em] text-muted">
                        {month}<br />{year}
                      </span>
                    </div>
                    <span className={clsx('th-sticker', pastEvent ? '' : 'th-sticker-lime')}>
                      {pastEvent ? 'Archive' : 'Upcoming'}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl italic leading-none">{event.title}</h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                    {event.description}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                    {event.tags?.slice(0, 3).map(tag => (
                      <span key={tag} className="border border-line/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                        {tag}
                      </span>
                    ))}
                    <ArrowUpRight size={18} className="th-arrow ml-auto text-accent" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {displayed.length === 0 && (
          <div className="th-card th-paper mt-10 p-8 text-center">
            <p className="th-pixel text-xs">No matches</p>
            <p className="mt-3 text-sm text-muted">
              Nothing in this view matches “{query.trim()}”. Try another search or switch tabs.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="btn-ghost mt-5 !py-2 text-xs"
            >
              Clear search
            </button>
          </div>
        )}
      </div>

      <EventModal event={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
