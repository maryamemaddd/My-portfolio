import React, { useRef, memo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * @typedef {Object} AnimatedCounterProps
 * @property {number} [from]
 * @property {number | null} [to]
 * @property {number} [duration]
 * @property {boolean} [isDecimal]
 * @property {string} [prefix]
 * @property {string} [suffix]
 * @property {string | null} [staticValue]
 */

/** @param {AnimatedCounterProps} props */
function AnimatedCounter({
  from = 0,
  to,
  duration = 1.4,
  isDecimal = false,
  prefix = '',
  suffix = '',
  staticValue = null,
}) {
  /** @type {React.MutableRefObject<HTMLSpanElement | null>} */
  const spanRef = useRef(null);
  const hasAnimated = useRef(false);

  const formatVal = (val) => {
    return isDecimal ? val.toFixed(2) : Math.floor(val).toLocaleString();
  };

  const finalStr = to !== undefined && to !== null ? `${prefix}${formatVal(to)}${suffix}` : '';

  const containerRef = useScrollReveal(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    if (staticValue !== null && staticValue !== undefined) return;
    if (to === undefined || to === null) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (spanRef.current) spanRef.current.textContent = finalStr;
      return;
    }

    // Safety guarantee: Ensure final string is set once animation duration elapses
    setTimeout(
      () => {
        if (spanRef.current) spanRef.current.textContent = finalStr;
      },
      duration * 1000 + 150
    );

    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentVal = from + (to - from) * easeOut;

      if (spanRef.current) {
        spanRef.current.textContent = `${prefix}${formatVal(currentVal)}${suffix}`;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        if (spanRef.current) spanRef.current.textContent = finalStr;
      }
    };

    requestAnimationFrame(step);
  });

  if (staticValue !== null && staticValue !== undefined) {
    return <span ref={containerRef}>{staticValue}</span>;
  }

  return (
    <span ref={containerRef} aria-label={finalStr}>
      <span ref={spanRef}>
        {prefix}
        {formatVal(from)}
        {suffix}
      </span>
    </span>
  );
}

export default memo(AnimatedCounter);
