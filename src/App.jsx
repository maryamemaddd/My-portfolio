import React, { lazy, Suspense, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import BackgroundBlobs from './components/BackgroundBlobs';
import ScrollToTop from './components/ScrollToTop';
import Hero from './sections/Hero';

// Code-split all below-the-fold sections with React.lazy
const About = lazy(() => import('./sections/About'));
const Skills = lazy(() => import('./sections/Skills'));
const Projects = lazy(() => import('./sections/Projects'));
const EducationAchievements = lazy(() => import('./sections/EducationAchievements'));
const Contact = lazy(() => import('./sections/Contact'));

// Dedicated reserved-height skeleton that keeps exact anchor ID accessible immediately on page load
function SectionSkeleton({ id, minHeight, title, badge }) {
  return (
    <section
      id={id}
      style={{ minHeight }}
      className="relative py-14 px-4 sm:px-6 lg:px-8 overflow-hidden w-full"
      aria-busy="true"
      aria-label={title}
    >
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center sm:text-left space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-600 dark:text-cyan-400 uppercase">
            <span>{badge}</span>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white section-title-wrap">
              {title}
            </h2>
          </div>
        </div>
        {/* Subtle glass placeholder matching the visual aesthetic without layout shift */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="glass-card rounded-2xl h-44 opacity-30 animate-pulse" />
          <div className="glass-card rounded-2xl h-44 opacity-30 animate-pulse hidden md:block" />
          <div className="glass-card rounded-2xl h-44 opacity-30 animate-pulse hidden lg:block" />
        </div>
      </div>
    </section>
  );
}

export default function App() {
  /** @type {React.MutableRefObject<HTMLDivElement | null>} */
  const progressBarRef = useRef(null);

  // Top progress bar with direct hardware-accelerated transform (Zero React re-renders)
  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${progress})`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  // Prefetching below-the-fold sections on first user interaction or relaxed idle window (prevents TBT contention during initial paint)
  useEffect(() => {
    let prefetched = false;
    const prefetch = () => {
      if (prefetched) return;
      prefetched = true;
      import('./sections/About');
      import('./sections/Skills');
      import('./sections/Projects');
      import('./sections/EducationAchievements');
      import('./sections/Contact');
    };

    // Trigger on first intent to interact
    const onIntent = () => {
      prefetch();
      window.removeEventListener('scroll', onIntent);
      window.removeEventListener('touchstart', onIntent);
      window.removeEventListener('mousemove', onIntent);
    };

    window.addEventListener('scroll', onIntent, { passive: true, once: true });
    window.addEventListener('touchstart', onIntent, { passive: true, once: true });
    window.addEventListener('mousemove', onIntent, { passive: true, once: true });

    // Relaxed idle callback fallback
    const idleTimer =
      typeof window !== 'undefined' && 'requestIdleCallback' in window
        ? window.requestIdleCallback(prefetch, { timeout: 4500 })
        : setTimeout(prefetch, 4000);

    return () => {
      window.removeEventListener('scroll', onIntent);
      window.removeEventListener('touchstart', onIntent);
      window.removeEventListener('mousemove', onIntent);
      if (typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleTimer);
      } else {
        clearTimeout(idleTimer);
      }
    };
  }, []);

  // Synchronize URL hash landing on mount and external hashchange (e.g. /#contact, /#projects, refresh mid-page)
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (hash && hash.length > 1) {
        const targetId = hash.substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          requestAnimationFrame(() => {
            targetEl.scrollIntoView({ behavior: 'auto' });
          });
        }
      }
    };

    // Delay slightly to ensure browser has completed initial paint & DOM reconciliation
    const initTimer = setTimeout(scrollToHash, 50);
    window.addEventListener('hashchange', scrollToHash);

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F6F8FC] dark:bg-[#070913] text-slate-800 dark:text-slate-100 selection:bg-indigo-500/25 selection:text-indigo-700 dark:selection:bg-cyan-400/25 dark:selection:text-cyan-200 transition-colors duration-300">
      {/* Top Scroll Progress Bar */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400 z-50 origin-left pointer-events-none will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-lg focus:shadow-md"
      >
        Skip to main content
      </a>

      {/* Static CSS Background Gradients (Zero runtime JS, zero blur filters) */}
      <BackgroundBlobs />

      {/* Smart Sticky Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main id="main-content" className="relative z-10">
        {/* Eagerly loaded Above-The-Fold Hero */}
        <Hero />

        {/* Lazy-loaded Below-The-Fold Sections with Dedicated Reserved-Height Skeletons */}
        <Suspense
          fallback={
            <SectionSkeleton
              id="about"
              minHeight="540px"
              title="About Me"
              badge="Profile Overview"
            />
          }
        >
          <About />
        </Suspense>

        <Suspense
          fallback={
            <SectionSkeleton
              id="skills"
              minHeight="620px"
              title="Skills & Expertise"
              badge="Core Competencies"
            />
          }
        >
          <Skills />
        </Suspense>

        <Suspense
          fallback={
            <SectionSkeleton
              id="projects"
              minHeight="960px"
              title="Featured Projects"
              badge="Engineered Solutions"
            />
          }
        >
          <Projects />
        </Suspense>

        <Suspense
          fallback={
            <SectionSkeleton
              id="education-achievements"
              minHeight="860px"
              title="Education & Achievements"
              badge="Academic Excellence & Recognition"
            />
          }
        >
          <EducationAchievements />
        </Suspense>

        <Suspense
          fallback={
            <SectionSkeleton
              id="contact"
              minHeight="680px"
              title="Contact Me"
              badge="Get In Touch"
            />
          }
        >
          <Contact />
        </Suspense>
      </main>

      {/* Scroll To Top Button */}
      <ScrollToTop />
    </div>
  );
}
