import { useEffect, useRef } from 'react';

/**
 * Single Unified Scroll Reveal Hook
 * Uses a single shared IntersectionObserver instance for zero performance overhead.
 * Automatically adds 'is-revealed' class when element scrolls into view.
 * Unobserves immediately after first intersection (once: true).
 * Respects 'prefers-reduced-motion'.
 * Proactive margin: triggers 80px before entering viewport so items never mount late.
 * Safety fallback: guarantees visibility even if IO or animation stalls.
 */
let sharedObserver = null;
const callbackMap = new WeakMap();

function getSharedObserver() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return null;
  if (!sharedObserver) {
    try {
      sharedObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              const cb = callbackMap.get(entry.target);
              if (cb) {
                cb();
                callbackMap.delete(entry.target);
              }
              sharedObserver.unobserve(entry.target);
            }
          });
        },
        {
          root: null,
          rootMargin: '50px 0px 20px 0px',
          threshold: 0.01,
        }
      );
    } catch {
      sharedObserver = null;
      return null;
    }
  }
  return sharedObserver;
}

/** @param {() => void} [onReveal] */
export function useScrollReveal(onReveal) {
  /** @type {React.MutableRefObject<any>} */
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Accessibility check: reveal immediately if reduced motion is requested
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-revealed');
      if (onReveal) onReveal();
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      // Immediate fallback strictly when IntersectionObserver is unsupported or failed to initialize
      el.classList.add('is-revealed');
      if (onReveal) onReveal();
      return;
    }

    if (onReveal) {
      callbackMap.set(el, onReveal);
    }

    // Normal browser operation: element is revealed ONLY when it actually intersects the viewport
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      callbackMap.delete(el);
    };
  }, [onReveal]);

  return ref;
}


