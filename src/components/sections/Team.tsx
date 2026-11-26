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

function Avatar({ member, className = '' }: { member: Member; className?: string }) {
  if (member.photo) {
    return (
      <img
        src={member.photo}
        alt={member.name}
        loading="lazy"
        decoding="async"
        className={clsx('h-full w-full object-cover', className)}
      />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-accent/15 font-display text-xl text-accent">
      {initials(member.name)}
    </div>
  );
}

export function Team() {
  const [year, setYear] = useState<(typeof years)[number]>('2025-2026');
  const { members, loading } = useMembers(year);
  const [selected, setSelected] = useState<Member | null>(null);

  const leads = members.filter(member => roleOrder.includes(normalizeRole(member.role)));
  const rest = members.filter(member => !roleOrder.includes(normalizeRole(member.role)));

  return (
    <section id="team" className="section-block border-y border-line/15 bg-surface">
      <div className="container-page">
        <SectionHeading
          variant="split"
          eyebrow="05 / Team"
          title={
            <>
              The people doing the work<span className="text-accent">.</span>
            </>
          }
          intro="A rotating crew of students who plan, build, design, photograph, recruit and occasionally sleep."
        />

        <div className="mt-9 flex flex-wrap gap-6 border-b border-line/15">
          {years.map(y => (
            <button
              key={y}
              onClick={() => setYear(y)}
              aria-current={year === y ? 'true' : undefined}
              className={clsx(
                'relative pb-3 font-mono text-xs uppercase tracking-[0.14em] transition-colors',
                year === y ? 'text-ink' : 'text-muted hover:text-ink',
              )}
            >
              {y}
              <span
                className={clsx(
                  'absolute inset-x-0 -bottom-px h-[2px] origin-left bg-accent transition-transform duration-300',
                  year === y ? 'scale-x-100' : 'scale-x-0',
                )}
              />
            </button>
          ))}
        </div>

        {loading && (
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="card h-40 animate-pulse p-3">
                <div className="h-full w-full bg-surface-2" />
              </div>
            ))}
          </div>
        )}

        {!loading && (
          <>
            {leads.length > 0 && (
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {leads.map((member, i) => (
                  <div key={member._id || member.name}>
                    <button
                      onClick={() => setSelected(member)}
                      className="group block w-full border border-line/15 bg-canvas text-left transition-colors hover:border-accent/60"
                    >
                      <div className="image-hover relative aspect-[4/5]">
                        <Avatar member={member} />
                        <span className="absolute right-3 top-3 border border-line/20 bg-surface px-2 py-1 font-mono text-[12px] text-ink">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-3 border-t border-line/15 px-4 py-3">
                        <div className="min-w-0">
                          <p className="display truncate text-xl leading-tight">{member.name}</p>
                          <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                            {normalizeRole(member.role)}
                          </p>
                        </div>
                        <ArrowUpRight
                          size={15}
                          className="mt-1 flex-none text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            )}

            {rest.length > 0 && (
              <div className="mt-10">
                <p className="eyebrow mb-4">And the rest of the crew</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {rest.map(member => (
                    <button
                      key={member._id || member.name}
                      onClick={() => setSelected(member)}
                      className="card group flex items-center gap-3 p-3 text-left transition-colors hover:border-accent/60"
                    >
                      <div className="image-hover h-12 w-12 flex-none">
                        <Avatar member={member} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{member.name}</p>
                        <p className="mt-0.5 truncate font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                          {normalizeRole(member.role)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {members.length === 0 && (
              <div className="card mt-10 p-10 text-center text-sm text-muted">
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
