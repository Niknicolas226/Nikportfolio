import { useCallback, useEffect, useState } from 'react';

/**
 * Lightweight client-side router using the browser History API.
 * Supports:
 * - `/` (home)
 * - `/services`, `/case-studies`, `/blog`, `/blog/:slug`
 * - Any unknown path -> Custom 404 page
 * - Hash navigation back to home sections (e.g. `/#projects`, `/#contact`)
 */
export function useRouter() {
  const [path, setPath] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname || '/' : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to) => {
    if (typeof window === 'undefined') return;

    // Handle hash links like `/#about` or `#about`
    if (to.startsWith('#') || to.startsWith('/#')) {
      const hash = to.startsWith('/#') ? to.slice(1) : to;
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
        setPath('/');
        requestAnimationFrame(() => {
          setTimeout(() => {
            const target = document.getElementById(hash.slice(1));
            target?.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        });
      } else {
        const target = document.getElementById(hash.slice(1));
        target?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (to === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.pushState({}, '', to);
    setPath(to);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return { path, navigate };
}

