import { useState } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { useMembers } from '../../hooks/useMembers';
import { TiltedCard } from '../reactbits/TiltedCard';
import { MemberModal } from '../modals/MemberModal';
import type { Member } from '../../types';

const years = ['2025-2026', '2024-2025'] as const;

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
}

const gradients: Record<string, string> = {
  'Chief Architect': 'from-violet-600 to-indigo-600',
  'Executive Director': 'from-indigo-600 to-cyan-600',
  'Lead Developer': 'from-cyan-600 to-teal-600',
  'Lead Designer': 'from-fuchsia-600 to-pink-600',
  'Events Lead': 'from-orange-500 to-amber-500',
  'Community Lead': 'from-emerald-500 to-green-600',
};

function getRoleGradient(role: string) {
  return gradients[role] || 'from-accent-600 to-cyan-600';
}

export function Team() {
  const [year, setYear] = useState<typeof years[number]>('2025-2026');
  const { members, loading } = useMembers(year);
  const [selected, setSelected] = useState<Member | null>(null);

  return (
    <section id="team" className="section-padding relative overflow-hidden">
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
            Team
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5">
            Meet the{' '}
            <span className="gradient-text">builders</span>
          </h2>
          <p className="text-white/55 max-w-xl mx-auto text-base text-balance">
            A diverse team of coders, designers, and problem-solvers shaping the future of SDC.
          </p>
        </motion.div>

        {/* Year switcher */}
        <div className="flex justify-center mb-10">
          <div className="flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-white/[0.03]">
            {years.map(y => (
              <button
                key={y}
                onClick={() => setYear(y)}
                className={clsx(
                  'px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                  year === y
                    ? 'bg-accent-600 text-white shadow-lg shadow-accent-600/25'
                    : 'text-white/50 hover:text-white',
                )}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        {/* Loading shimmer */}
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 animate-pulse">
                <div className="w-14 h-14 rounded-xl bg-white/8 mx-auto mb-3" />
                <div className="h-3 bg-white/8 rounded w-3/4 mx-auto mb-2" />
                <div className="h-2 bg-white/5 rounded w-1/2 mx-auto" />
              </div>
            ))}
          </div>
        )}

        {/* Members grid */}
        {!loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {members.map((member, i) => (
              <motion.div
                key={member._id || member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
              >
                <TiltedCard>
                  <button
                    onClick={() => setSelected(member)}
                    className="w-full text-center group p-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06] transition-all duration-300"
                  >
                    {/* Avatar */}
                    <div className="mx-auto mb-3 relative w-14 h-14">
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={member.name}
                          className="w-14 h-14 rounded-xl object-cover ring-1 ring-white/10 group-hover:ring-accent-500/40 transition-all duration-300"
                        />
                      ) : (
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${getRoleGradient(member.role)} flex items-center justify-center ring-1 ring-white/10 group-hover:ring-accent-500/40 transition-all duration-300`}>
                          <span className="text-white font-bold text-sm">{getInitials(member.name)}</span>
                        </div>
                      )}
                    </div>

                    <p className="text-white text-xs font-semibold leading-snug mb-1 group-hover:text-accent-300 transition-colors duration-200">
                      {member.name}
                    </p>
                    <p className="text-white/40 text-xs">{member.role}</p>
                  </button>
                </TiltedCard>
              </motion.div>
            ))}
          </div>
        )}

        {!loading && members.length === 0 && (
          <div className="text-center py-16 text-white/30 text-sm">
            No members found for {year}.
          </div>
        )}
      </div>

      <MemberModal member={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
