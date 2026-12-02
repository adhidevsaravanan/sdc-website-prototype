import { X } from 'lucide-react';
import { LinkedinIcon, InstagramIcon, GithubIcon } from '../icons/SocialIcons';
import { useDialog } from '../../hooks/useDialog';
import type { Member } from '../../types';

interface MemberModalProps {
  member: Member | null;
  onClose: () => void;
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

export function MemberModal({ member, onClose }: MemberModalProps) {
  const dialogRef = useDialog<HTMLDivElement>(Boolean(member), onClose);

  if (!member) return null;

  const socials = [
    { label: 'LinkedIn', href: member.linkedin, Icon: LinkedinIcon },
    { label: 'Instagram', href: member.instagram, Icon: InstagramIcon },
    { label: 'GitHub', href: member.github, Icon: GithubIcon },
  ].filter(social => Boolean(social.href));

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose} role="presentation">
      <div className="absolute inset-0 bg-black/80" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={member.name}
        tabIndex={-1}
        className="th-card th-paper relative w-full max-w-sm overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border-2 border-line bg-canvas text-ink transition-colors hover:bg-accent hover:text-black"
          aria-label="Close member details"
        >
          <X size={16} />
        </button>

        <div className="image-hover relative aspect-[5/4]">
          {member.photo ? (
            <img src={member.photo} alt={member.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-black font-display text-5xl text-accent">
              {initials(member.name)}
            </div>
          )}
        </div>

        <div className="p-6 text-center">
          <h3 className="font-display text-3xl uppercase leading-none">{member.name}</h3>
          <span className="th-sticker th-sticker-pink mt-3">{member.role}</span>
          {member.department && (
            <p className="mt-3 font-mono text-[13px] uppercase tracking-[0.12em] text-muted">
              {member.department}
            </p>
          )}

          {socials.length ? (
            <div className="mt-6 flex justify-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on ${label}`}
                  className="flex h-10 w-10 items-center justify-center border border-line/20 text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          ) : (
            <p className="mt-6 font-mono text-[13px] uppercase tracking-[0.12em] text-muted">
              No social links yet
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
