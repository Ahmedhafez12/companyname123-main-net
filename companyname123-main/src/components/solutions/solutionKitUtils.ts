import { useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Shared design tokens, animation helpers and hooks for the solution pages
// (kept out of SolutionKit.tsx so that file only exports components).

export const C = {
  primary: '#005E96',
  secondary: '#44C8F5',
  accent: '#7CCCBF',
  cta: '#A6CE39',
  bg: '#002C3D',
} as const;

export const EASE = [0.22, 1, 0.36, 1] as const;
export const GRADIENT_TEXT = `linear-gradient(135deg, ${C.cta}, ${C.accent}, ${C.secondary})`;

export const pad = (n: number) => String(n).padStart(2, '0');

export const reveal = (delay = 0, y = 28) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, delay, ease: EASE },
});

/** Scrolls to `location.hash` (centred in the viewport) on mount, route change and hashchange. */
export function useHashScroll() {
  const location = useLocation();

  const scrollToHash = useCallback((hash: string) => {
    if (!hash) return;
    const element = document.querySelector(hash);
    if (!element) return;
    requestAnimationFrame(() => {
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top + window.pageYOffset;
      const targetTop = elementTop - window.innerHeight / 2 + Math.min(rect.height, window.innerHeight) / 2;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    });
  }, []);

  useEffect(() => {
    const hash = location.hash;
    if (hash) {
      const attemptScroll = (attempts = 0) => {
        if (document.querySelector(hash)) scrollToHash(hash);
        else if (attempts < 5) setTimeout(() => attemptScroll(attempts + 1), 100 * (attempts + 1));
      };
      setTimeout(() => attemptScroll(), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.hash, location.pathname, scrollToHash]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) setTimeout(() => scrollToHash(hash), 100);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToHash]);

  return scrollToHash;
}
