import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LinkedinIcon, InstagramIcon, GithubIcon } from '../icons/SocialIcons';
import type { Member } from '../../types';

interface MemberModalProps {
  member: Member | null;
  onClose: () => void;
}

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
}

export function MemberModal({ member, onClose }: MemberModalProps) {
  useEffect(() => {
    if (!member) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [member, onClose]);

  if (!member) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-sm glass rounded-2xl p-6 shadow-2xl shadow-black/50 animate-fade-up"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
        >
          <X size={16} />
        </button>

        <div className="flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="relative mb-4">
            {member.photo ? (
              <img
                src={member.photo}
                alt={member.name}
                className="w-24 h-24 rounded-2xl object-cover ring-2 ring-accent-500/30"
              />
            ) : (
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-600 to-cyan-600 flex items-center justify-center ring-2 ring-accent-500/30">
                <span className="text-white font-bold text-2xl">{getInitials(member.name)}</span>
              </div>
            )}
          </div>

          <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
          <span className="px-3 py-1 rounded-full bg-accent-600/20 text-accent-300 text-xs font-semibold mb-2">
            {member.role}
          </span>
          <p className="text-white/50 text-sm mb-5">{member.department}</p>

          {/* Social links */}
          <div className="flex gap-3 justify-center">
            {member.linkedin && (
              <a href={member.linkedin} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all">
                <LinkedinIcon size={16} />
              </a>
            )}
            {member.instagram && (
              <a href={member.instagram} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all">
                <InstagramIcon size={16} />
              </a>
            )}
            {member.github && (
              <a href={member.github} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all">
                <GithubIcon size={16} />
              </a>
            )}
            {!member.linkedin && !member.instagram && !member.github && (
              <p className="text-white/30 text-xs">No social links available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
