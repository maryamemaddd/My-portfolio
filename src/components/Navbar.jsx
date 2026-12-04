import React, { useState, useEffect, memo } from 'react';
import { Menu, X, FileDown, Sun, Moon } from 'lucide-react';
import { personalInfo, navigationLinks } from '../data/portfolio';
import { downloadCv } from '../utils/downloadCv';
import { useTheme } from '../hooks/useTheme';

export default memo(function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window !== 'undefined') {
      const currentHash = window.location.hash.replace('#', '');
      if (currentHash && navigationLinks.some((link) => link.href === `#${currentHash}`)) {
        return currentHash;
      }
    }
    return 'home';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const sectionIds = navigationLinks.map((link) => link.href.substring(1));
    let observer = null;

    const attachObserver = () => {
      if (observer) observer.disconnect();

      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      if (elements.length === 0) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        {
          root: null,
          rootMargin: '-20% 0px -60% 0px',
          threshold: 0,
        }
      );

      elements.forEach((el) => observer.observe(el));
    };

    attachObserver();
    const timer = setTimeout(attachObserver, 800);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, []);

  // Passive, throttled scroll check for navbar glass styling
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.substring(1);

    if (window.history.pushState) {
      window.history.pushState(null, '', href);
    } else {
      window.location.hash = href;
    }

    setActiveSection(targetId);

    const scrollToTarget = () => {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
        return true;
      }
      return false;
    };

    if (!scrollToTarget()) {
      let attempts = 0;
      const retry = setInterval(() => {
        attempts++;
        if (scrollToTarget() || attempts > 20) {
          clearInterval(retry);
        }
      }, 50);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-sm dark:shadow-lg dark:shadow-black/30'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Avatar & Name */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-cyan-400 rounded-xl px-1 py-0.5"
          aria-label="Maryam Emad Hamdy Home"
        >
          <div className="relative w-10 h-10 rounded-xl overflow-hidden p-[2px] bg-gradient-to-br from-indigo-600 via-violet-500 to-cyan-400 shadow-sm transition-transform group-hover:scale-105">
            <img
              src={personalInfo.photo}
              alt="Maryam Emad Hamdy"
              width="40"
              height="40"
              className="w-full h-full object-cover object-top rounded-[9px]"
            />
          </div>
          <span className="font-heading font-bold text-slate-900 dark:text-white text-lg tracking-tight hidden sm:inline-block transition-colors">
            Maryam <span className="gradient-text-vibrant">Emad</span>
          </span>
        </a>

        {/* Desktop Navigation Pill */}
        <nav
          className="hidden lg:flex items-center space-x-1 px-2 py-1.5 rounded-2xl bg-white/75 dark:bg-[#0D1122]/75 border border-slate-200/80 dark:border-indigo-500/20 shadow-sm backdrop-blur-md"
          aria-label="Main Navigation"
        >
          {navigationLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 text-sm font-medium rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'text-indigo-700 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-xl bg-indigo-50 dark:bg-indigo-500/20 border border-indigo-200 dark:border-indigo-400/35 transition-all duration-200" />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions: Theme Toggle + Download CV */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/85 dark:bg-[#11162B]/90 text-slate-700 dark:text-amber-300 border border-slate-200/90 dark:border-indigo-500/25 hover:border-indigo-400 dark:hover:border-cyan-400/50 hover:scale-105 shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-cyan-400 cursor-pointer"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          <button
            type="button"
            onClick={downloadCv}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 rounded-xl shadow-md shadow-indigo-500/25 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>Download CV</span>
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/90 dark:bg-[#11162B]/90 text-indigo-600 dark:text-amber-300 border border-slate-200 dark:border-indigo-500/25 shadow-sm cursor-pointer"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={downloadCv}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 rounded-xl shadow-sm cursor-pointer"
            aria-label="Download CV"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-nav overflow-hidden transition-all duration-200 shadow-lg">
          <div className="px-4 pt-3 pb-6 space-y-1.5">
            {navigationLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`block px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-white border-l-4 border-indigo-600 dark:border-cyan-400'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            <div className="pt-4 mt-2 border-t border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  downloadCv();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl shadow-sm cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>Download CV</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
});
