import React from 'react';

/**
 * High-performance static CSS radial-gradient background for Light & Dark modes.
 * Zero JavaScript, zero GPU blur filters, zero long tasks.
 */
export default React.memo(function BackgroundBlobs() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Subtle Dot Grid Pattern (Light & Dark) */}
      <div
        className="absolute inset-0 opacity-[0.38] dark:opacity-0 transition-opacity duration-300"
        style={{
          backgroundImage: 'radial-gradient(rgba(79, 70, 229, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="absolute inset-0 opacity-0 dark:opacity-[0.14] transition-opacity duration-300"
        style={{
          backgroundImage: 'radial-gradient(rgba(129, 140, 248, 0.45) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Light Mode Atmospheric Mesh */}
      <div
        className="absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-300"
        style={{
          background: `
            radial-gradient(circle 680px at 8% 4%, rgba(99, 102, 241, 0.13) 0%, transparent 65%),
            radial-gradient(circle 580px at 92% 24%, rgba(6, 182, 212, 0.12) 0%, transparent 65%),
            radial-gradient(circle 620px at 18% 82%, rgba(168, 85, 247, 0.09) 0%, transparent 65%),
            radial-gradient(circle 500px at 84% 88%, rgba(79, 70, 229, 0.08) 0%, transparent 65%)
          `,
        }}
      />

      {/* Dark Mode Aurora Glows */}
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-300"
        style={{
          background: `
            radial-gradient(circle 680px at 6% 2%, rgba(79, 70, 229, 0.22) 0%, transparent 68%),
            radial-gradient(circle 560px at 94% 32%, rgba(34, 211, 238, 0.14) 0%, transparent 68%),
            radial-gradient(circle 600px at 14% 84%, rgba(124, 58, 237, 0.16) 0%, transparent 68%),
            radial-gradient(circle 480px at 88% 88%, rgba(79, 70, 229, 0.14) 0%, transparent 68%)
          `,
        }}
      />
    </div>
  );
});
