import { useState } from 'react';
import { motion } from 'framer-motion';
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
    <div className="flex h-full w-full items-center justify-center bg-brand-violet/15 font-display text-lg font-bold text-brand-text">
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
    <section id="team" className="section-block border-y border-line/10 bg-surface">
      <div className="container-page">
        <SectionHeading
          variant="split"
          eyebrow="05 / Team"
          title={
            <>
              The people doing the work<span className="text-brand-text">.</span>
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
                  'absolute inset-x-0 -bottom-px h-[2px] origin-left bg-brand-violet transition-transform duration-300',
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
                  <motion.div
                    key={member._id || member.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.04, 0.3), duration: 0.4 }}
                  >
                    <button
                      onClick={() => setSelected(member)}
                      className="group image-hover relative block aspect-[4/5] w-full border border-line/15 text-left"
                    >
                      <Avatar member={member} />
                      <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 z-20 p-5">
                        <p className="font-display text-xl font-bold leading-tight text-white">{member.name}</p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                          {normalizeRole(member.role)}
                        </p>
                      </div>
                      <span className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center border border-white/30 bg-ink/30 font-mono text-[10px] text-white">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </button>
                  </motion.div>
                ))}
              </div>
            )}

            {rest.length > 0 && (
              <div className="mt-10">
                <p className="eyebrow mb-4">And the rest of the crew</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {rest.map((member, i) => (
                    <motion.button
                      key={member._id || member.name}
                      onClick={() => setSelected(member)}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(i * 0.02, 0.3), duration: 0.35 }}
                      className="card group flex items-center gap-3 p-3 text-left transition-colors hover:border-brand-violet/50"
                    >
                      <div className="image-hover h-12 w-12 flex-none">
                        <Avatar member={member} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold">{member.name}</p>
                        <p className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                          {normalizeRole(member.role)}
                        </p>
                      </div>
                    </motion.button>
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
