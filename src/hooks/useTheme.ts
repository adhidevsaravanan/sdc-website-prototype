import { useState, useEffect } from 'react';

type Theme = 'dark' | 'light';

function isTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light';
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';

  try {
    const stored = localStorage.getItem('sdc-theme');
    if (isTheme(stored)) return stored;
  } catch {
    // Storage can be unavailable in private browsing; fall back to the OS preference.
  }

  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'dark';
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-changing');
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }

    try {
      localStorage.setItem('sdc-theme', theme);
    } catch {
      // Storage can be unavailable in private browsing; the theme still works in this session.
    }

    const timeout = window.setTimeout(() => root.classList.remove('theme-changing'), 50);
    return () => window.clearTimeout(timeout);
  }, [theme]);

  const toggle = () => setTheme(current => (current === 'dark' ? 'light' : 'dark'));

  return { theme, toggle, isDark: theme === 'dark' };
}
