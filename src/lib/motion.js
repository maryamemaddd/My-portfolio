/**
 * High-performance, lightweight Framer Motion variants.
 * Strictly uses transform & opacity with fast 0.45s durations and hardware-accelerated easing.
 */

export const easeSmooth = [0.22, 1, 0.36, 1];

export const viewportOnce = {
  once: true,
  amount: 0.15,
};

export const containerStagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: easeSmooth,
    },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: easeSmooth,
    },
  },
};
