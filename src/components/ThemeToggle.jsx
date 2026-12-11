import { useEffect, useState } from 'react';
import { MoonIcon, SunIcon } from './Icons';

/**
 * Light/dark theme toggle.
 * - Defaults to the OS `prefers-color-scheme` when no manual choice is saved.
 * - Persists manual toggles to `localStorage` under `'theme'`.
 */
export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemChange = (event) => {
      // Only follow OS changes if the user hasn't manually overridden the theme
      if (!localStorage.getItem('theme')) {
        const nextDark = event.matches;
        document.documentElement.classList.toggle('dark', nextDark);
        setIsDark(nextDark);
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    setIsDark(nextDark);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-primary/50 hover:text-primary"
    >
      {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
    </button>
  );
}

