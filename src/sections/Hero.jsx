import React, { useState, useEffect, memo } from 'react';
import {
  ArrowRight,
  FileDown,
  Mail,
  ChevronDown,
  Trophy,
  Sparkles,
  GraduationCap,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { personalInfo } from '../data/portfolio';
import { downloadCv } from '../utils/downloadCv';

export default memo(function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % personalInfo.roleTitles.length);
        setIsFading(false);
      }, 240);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const currentRole = personalInfo.roleTitles[roleIndex];
  const article = /^[AEIOU]/i.test(currentRole) ? 'an' : 'a';

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[82vh] flex flex-col justify-center pt-24 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10 my-auto">

        {/* Left Column: Typography & CTAs (7 cols) */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6">

          {/* Availability Pill */}
          <div className="hero-in-1 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-indigo-50/90 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-400/30 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-cyan-300 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600 dark:bg-cyan-400" />
            </span>
            <span>Open to AI/ML &amp; Full-Stack Opportunities</span>
          </div>

          {/* Display Heading & Rotating Role */}
          <div className="space-y-4 hero-in-2">
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              <span className="block text-2xl sm:text-3xl font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                Hi, I&apos;m
              </span>
              <span className="gradient-text inline-block">
                {personalInfo.name}
              </span>
            </h1>

            {/* Dynamic Role Pill */}
            <div className="min-h-[3rem] flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="text-base sm:text-xl text-slate-600 dark:text-slate-400 font-medium">
                I am {article}
              </span>
              <span
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-xl font-heading font-bold text-base sm:text-xl bg-white/90 dark:bg-[#11162B] text-indigo-700 dark:text-cyan-300 border border-indigo-200/90 dark:border-indigo-400/30 shadow-sm transition-all duration-300 ${
                  isFading ? 'opacity-0 translate-y-1' : 'opacity-100 translate-y-0'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
                {currentRole}
              </span>
            </div>
          </div>

          {/* Tagline */}
          <p className="hero-in-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            {personalInfo.tagline}
          </p>

          {/* Action Buttons */}
          <div className="hero-in-4 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
            <button
              onClick={() => handleScrollTo('projects')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 hover:from-indigo-500 hover:to-violet-500 rounded-xl shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={downloadCv}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 bg-white/90 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 rounded-xl border border-slate-200/90 dark:border-indigo-400/25 hover:border-indigo-400 dark:hover:border-cyan-400/50 shadow-sm transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
            >
              <FileDown className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
              <span>Download CV</span>
            </button>

            <button
              onClick={() => handleScrollTo('contact')}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-white bg-transparent hover:bg-slate-200/50 dark:hover:bg-white/5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Social Links Row */}
          <div className="hero-in-5 pt-2 flex items-center justify-center lg:justify-start gap-3">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mr-1">
              Connect:
            </span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/90 dark:bg-[#11162B] text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 border border-slate-200/90 dark:border-indigo-500/20 hover:border-indigo-400 dark:hover:border-cyan-400/40 shadow-sm transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/90 dark:bg-[#11162B] text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 border border-slate-200/90 dark:border-indigo-500/20 hover:border-indigo-400 dark:hover:border-cyan-400/40 shadow-sm transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-xl bg-white/90 dark:bg-[#11162B] text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 border border-slate-200/90 dark:border-indigo-500/20 hover:border-indigo-400 dark:hover:border-cyan-400/40 shadow-sm transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Spotlight Portrait & Floating Badges (5 cols) */}
        <div className="lg:col-span-5 flex justify-center items-center relative hero-in-photo py-3">
          <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-[300px] md:h-[300px] flex items-center justify-center">

            {/* Ambient Halo */}
            <div
              className="absolute -inset-6 rounded-full pointer-events-none opacity-75 dark:opacity-90"
              style={{
                background: 'radial-gradient(circle, rgba(99, 102, 241, 0.24) 0%, rgba(6, 182, 212, 0.14) 45%, transparent 72%)',
              }}
            />

            {/* Outer Subtle Dashed Orbital Ring */}
            <div className="absolute -inset-3 rounded-full border border-dashed border-indigo-400/40 dark:border-cyan-400/30 pointer-events-none" />

            {/* Portrait Gradient Frame */}
            <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 shadow-2xl shadow-indigo-500/20 overflow-hidden">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-[#0D1122]">
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.photoAlt}
                  width="352"
                  height="352"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="w-full h-full object-cover object-top rounded-full select-none"
                />
              </div>
            </div>

            {/* Floating Highlight Pills (Hidden on tiny screens to keep portrait clean) */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#11162B]/95 border border-amber-300/80 dark:border-amber-500/35 shadow-lg absolute -top-2 -left-4 animate-subtle-float">
              <Trophy className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              <span className="text-xs font-bold text-slate-800 dark:text-amber-200">
                4th / 6,500+ · DIGITOPIA
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#11162B]/95 border border-indigo-200 dark:border-indigo-400/35 shadow-lg absolute bottom-3 -right-5 animate-subtle-float">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                AI/ML &amp; Full-Stack
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#11162B]/95 border border-emerald-200 dark:border-emerald-500/35 shadow-lg absolute bottom-4 -left-5">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-bold text-slate-800 dark:text-emerald-200">
                CS Grad · GPA 3.38 (A-)
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* Scroll Prompt */}
      <div className="relative z-10 mt-8 flex justify-center">
        <button
          onClick={() => handleScrollTo('about')}
          className="flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors focus:outline-none cursor-pointer"
          aria-label="Scroll down to About section"
        >
          <span className="text-[11px] uppercase tracking-widest font-semibold">Scroll</span>
          <ChevronDown className="w-4 h-4 text-indigo-600 dark:text-cyan-400 animate-bounce" />
        </button>
      </div>
    </section>
  );
});
