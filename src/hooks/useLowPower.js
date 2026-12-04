import { useState, useEffect } from 'react';

/**
 * useLowPower Hook
 * Detects low-power devices, mobile/touch viewports, or prefers-reduced-motion
 * to streamline animations to simple, low-cost opacity fades.
 */
const checkLowPower = () => {
  if (typeof window === 'undefined') return false;
  // 1. Reduced motion preference
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return true;

  // 2. Mobile or coarse touch pointer
  const isMobile = window.innerWidth < 768;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (isMobile || isTouch) return true;

  // 3. Low CPU core count
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) {
    return true;
  }

  // 4. Low RAM memory (Chrome/Edge deviceMemory in GB)
  const nav = /** @type {Navigator & { deviceMemory?: number }} */ (navigator);
  if (nav.deviceMemory && nav.deviceMemory <= 4) {
    return true;
  }

  return false;
};

export function useLowPower() {
  const [isLowPower, setIsLowPower] = useState(checkLowPower);

  useEffect(() => {
    const handleResize = () => {
      setIsLowPower(checkLowPower());
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isLowPower;
}
