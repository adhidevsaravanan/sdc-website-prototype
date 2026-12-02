import { useEffect, useRef, useState } from 'react';
import { clsx } from 'clsx';
import { asset } from '../../utils/assets';

type Phase = 'show' | 'leaving' | 'gone';

const STORAGE_KEY = 'sdc-preloaded';

/** Short, paper-poster preloader adapted from TinkerHub's white vision intro. */
export function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>(() => {
    try {
      if (
        sessionStorage.getItem(STORAGE_KEY) === '1' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return 'gone';
      }
    } catch {
      // Storage and matchMedia can be unavailable in restricted environments.
    }
    return 'show';
  });

  useEffect(() => {
    if (phase === 'show') {
      const leave = window.setTimeout(() => setPhase('leaving'), 1050);
      return () => window.clearTimeout(leave);
    }

    if (phase === 'leaving') {
      const finish = window.setTimeout(() => {
        try {
          sessionStorage.setItem(STORAGE_KEY, '1');
        } catch {
          // Storage can be unavailable in private browsing; the preloader still exits.
        }
        setPhase('gone');
      }, 350);
      return () => window.clearTimeout(finish);
    }

    return undefined;
  }, [phase]);

  useEffect(() => {
    if (phase === 'gone') return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    overlayRef.current?.focus();

    const keepFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      event.preventDefault();
      overlayRef.current?.focus();
    };
    window.addEventListener('keydown', keepFocus, true);

    return () => {
      window.removeEventListener('keydown', keepFocus, true);
      document.body.style.overflow = previousOverflow;
    };
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <div
      ref={overlayRef}
      className={clsx('th-preloader', phase === 'leaving' && 'th-preloader-exit')}
      role="status"
      aria-live="polite"
      aria-busy="true"
      tabIndex={-1}
    >
      <div className="relative flex h-full w-full items-center justify-center">
        <div className="th-preloader-orbit absolute h-32 w-32 md:h-44 md:w-44" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="th-preloader-dot"
              style={{
                transform: `translate(-50%, -50%) rotate(${i * 72}deg) translateY(calc(-1 * clamp(3.5rem, 9vw, 6rem)))`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
          <p className="th-pixel text-[10px] text-black/60 sm:text-xs">
            Student Developers Cell · CIT
          </p>
          <p className="mt-3 font-serif text-4xl uppercase leading-none sm:text-6xl">
            the <span className="italic">MISSION</span>
          </p>

          <div className="relative my-8 flex h-24 w-24 items-center justify-center border-2 border-black bg-[#febd2b] shadow-[4px_4px_0_#000] sm:h-32 sm:w-32">
            <img
              src={asset('/assets/logo.png')}
              alt=""
              className="h-16 w-16 object-contain sm:h-20 sm:w-20"
            />
          </div>

          <p className="max-w-md font-serif text-xl leading-tight tracking-[-0.02em] sm:text-3xl">
            Give students a place to build things that matter.
          </p>
          <div className="th-spinner mt-6 h-9 w-9 sm:h-12 sm:w-12" aria-hidden="true" />
          <span className="sr-only">Loading SDC, CIT</span>
        </div>
      </div>
    </div>
  );
}
