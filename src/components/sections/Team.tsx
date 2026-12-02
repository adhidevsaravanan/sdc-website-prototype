import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { useMembers } from '../../hooks/useMembers';
import { MemberModal } from '../modals/MemberModal';
import { SectionHeading } from '../layout/SectionHeading';
import type { Member } from '../../types';

const years = ['2025-2026', '2024-2025'] as const;

const roleOrder = [
  'Chief Architect',
  'Executive Director',
  'Lead Developer',
  'Lead Designer',
  'Events Lead',
  'Community Lead',
];

const tones = ['', 'th-sticker-pink', 'th-sticker-lime', 'th-sticker-purple'];

function normalizeRole(role: string) {
  const found = roleOrder.find(lead => role.toLowerCase().includes(lead.toLowerCase()));
  if (found) return found;
  const cleaned = role.trim().replace(/\s+/g, ' ');
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
}

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function Avatar({ member }: { member: Member }) {
  if (member.photo) {
    return (
      <img
        src={member.photo}
        alt={member.name}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <div className="halftone flex h-full w-full items-center justify-center bg-accent font-display text-4xl text-black">
      {initials(member.name)}
    </div>
  );
}

export function Team() {
  const [year, setYear] = useState<(typeof years)[number]>('2025-2026');
  const { members, loading, error, retry } = useMembers(year);
  const [selected, setSelected] = useState<Member | null>(null);

  const leads = members.filter(member => roleOrder.includes(normalizeRole(member.role)));
  const rest = members.filter(member => !roleOrder.includes(normalizeRole(member.role)));
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const directory = Array.from(new Set(members.map(member => normalizeRole(member.role))))
    .map(role => ({
      role,
      people: members.filter(member => normalizeRole(member.role) === role),
    }))
    .filter(group => group.people.length > 0);

  return (
    <section id="team" className="section-block border-y-2 border-line bg-surface/40">
      <div className="container-page">
        <SectionHeading
          variant="split"
          eyebrow="07 / Team"
          title={<>The people doing the work<span className="text-accent">.</span></>}
          intro="A rotating crew of students who plan, build, design, photograph, recruit and occasionally sleep."
        />

        <div className="mt-10 flex flex-wrap gap-3 border-b-2 border-line pb-4">
          {years.map(y => (
            <button
              key={y}
              onClick={() => setYear(y)}
              aria-current={year === y ? 'true' : undefined}
              className={clsx(
                'th-sticker',
                year !== y && 'bg-transparent text-ink shadow-none opacity-60',
              )}
            >
              {y}
            </button>
          ))}
        </div>

        {error && (
          <div role="status" className="th-note mt-8 text-sm text-muted">
            Couldn&apos;t load live records for {year} — showing the latest team list we have.{' '}
            <button type="button" onClick={retry} className="underline underline-offset-4">
              Try again
            </button>
          </div>
        )}

        {loading && (
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="th-card h-40 animate-pulse p-3">
                <div className="h-full w-full bg-surface-2" />
              </div>
            ))}
          </div>
        )}

        {!loading && (
          <>
            {leads.length > 0 && (
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {leads.map((member, i) => (
                  <button
                    key={member._id || member.name}
                    onClick={() => setSelected(member)}
                    className={clsx(
                      'th-card th-paper group block w-full text-left transition-transform duration-200 hover:translate-y-[-4px]',
                      i % 2 === 0 ? 'th-tilt-left' : 'th-tilt-right',
                    )}
                  >
                    <div className="image-hover relative aspect-[4/5] border-b-2 border-line">
                      <Avatar member={member} />
                      <span className={clsx('th-sticker absolute right-3 top-3', tones[i % tones.length])}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3 px-4 py-3">
                      <div className="min-w-0">
                        <p className="truncate font-display text-2xl uppercase leading-none">{member.name}</p>
                        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                          {normalizeRole(member.role)}
                        </p>
                      </div>
                      <ArrowUpRight size={18} className="th-arrow mt-1 flex-none text-accent" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {rest.length > 0 && (
              <div className="mt-12">
                <p className="th-note mb-5 rotate-[-2deg]">and the rest of the crew</p>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {rest.map(member => (
                    <button
                      key={member._id || member.name}
                      onClick={() => setSelected(member)}
                      className="th-card th-paper group flex items-center gap-3 p-3 text-left"
                    >
                      <div className="image-hover h-14 w-14 flex-none border-2 border-line">
                        <Avatar member={member} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{member.name}</p>
                        <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                          {normalizeRole(member.role)}
                        </p>
                      </div>
                      <ArrowUpRight size={14} className="th-arrow ml-auto hidden flex-none text-accent sm:block" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {directory.length > 0 && (
              <div className="mt-16 border-t-2 border-line pt-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="th-pixel text-xs text-muted">07 / Roll call</p>
                    <p className="mt-3 font-serif text-4xl italic leading-none sm:text-5xl">
                      the directory<span className="text-accent">.</span>
                    </p>
                  </div>
                  <span className="th-sticker th-sticker-lime">Hover to reveal</span>
                </div>

                <div className="mt-8">
                  {directory.map(group => {
                    const slug = group.role.toLowerCase().replace(/\s+/g, '-');
                    const open = openGroup === group.role;
                    return (
                      <div key={group.role} className="th-directory-row">
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={`directory-${slug}`}
                          onClick={() => setOpenGroup(open ? null : group.role)}
                          className="flex w-full items-baseline justify-between gap-4 py-4 text-left"
                        >
                          <span className="font-serif text-3xl italic lowercase leading-none sm:text-4xl">
                            {group.role}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                            {String(group.people.length).padStart(2, '0')}
                          </span>
                        </button>
                        <div
                          id={`directory-${slug}`}
                          className={clsx(
                            'grid transition-[grid-template-rows] duration-300 ease-out',
                            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                          )}
                        >
                          <div className="overflow-hidden">
                            <div className="flex flex-wrap gap-2 pb-5">
                              {group.people.map(member => (
                                <button
                                  key={member._id || member.name}
                                  type="button"
                                  onClick={() => setSelected(member)}
                                  className="border-2 border-line/20 bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink transition-colors hover:border-line hover:bg-accent hover:text-black"
                                >
                                  {member.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {members.length === 0 && !error && (
              <div className="th-card th-paper mt-12 p-10 text-center text-sm text-muted">
                No team records yet for {year}.
              </div>
            )}
          </>
        )}
      </div>

      <MemberModal member={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
