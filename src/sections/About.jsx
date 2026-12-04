import React, { memo } from 'react';
import {
  Sparkles,
  GraduationCap,
  Trophy,
  Users,
  Award,
  Briefcase,
  Globe2,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { aboutData, personalInfo } from '../data/portfolio';
import AnimatedCounter from '../components/AnimatedCounter';
import { useScrollReveal } from '../hooks/useScrollReveal';

const STAT_THEMES = {
  gpa: {
    iconWrap:
      'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400 border-indigo-200 dark:border-indigo-400/25',
    label: 'text-indigo-600 dark:text-indigo-300',
    topBar: 'from-indigo-500 to-violet-500',
  },
  rank: {
    iconWrap:
      'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400 border-amber-200 dark:border-amber-400/25',
    label: 'text-amber-600 dark:text-amber-300',
    topBar: 'from-amber-400 to-orange-500',
  },
  project_grade: {
    iconWrap:
      'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 border-emerald-200 dark:border-emerald-400/25',
    label: 'text-emerald-600 dark:text-emerald-300',
    topBar: 'from-emerald-400 to-teal-500',
  },
  platforms: {
    iconWrap:
      'bg-cyan-100 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400 border-cyan-200 dark:border-cyan-400/25',
    label: 'text-cyan-600 dark:text-cyan-300',
    topBar: 'from-cyan-400 to-indigo-500',
  },
};

export default memo(function About() {
  const bentoRef = useScrollReveal();
  const statsRef = useScrollReveal();

  const statIcons = {
    gpa: GraduationCap,
    rank: Trophy,
    competitors: Users,
    project_grade: Award,
    platforms: Layers,
  };

  return (
    <section id="about" className="relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="text-center sm:text-left space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-600 dark:text-cyan-400 uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile Overview</span>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white section-title-wrap">
              About Me
            </h2>
          </div>
        </div>

        {/* Compact Highlight Metrics Strip */}
        <div
          ref={statsRef}
          className="reveal-group-stagger grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
        >
          {aboutData.stats.map((stat) => {
            const Icon = statIcons[stat.id] || Sparkles;
            const theme = STAT_THEMES[stat.id] || STAT_THEMES.gpa;

            return (
              <div
                key={stat.id}
                className="reveal-child glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div className={`h-1 w-full bg-gradient-to-r ${theme.topBar}`} />
                <div className="p-4 flex items-start gap-3">
                  <div className={`p-2 rounded-xl border shrink-0 ${theme.iconWrap}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight leading-none">
                      {stat.numericValue !== null ? (
                        <AnimatedCounter
                          from={0}
                          to={stat.numericValue}
                          duration={1.3}
                          isDecimal={stat.isDecimal}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                        />
                      ) : (
                        <span>{stat.value}</span>
                      )}
                    </div>
                    <p className={`text-xs font-bold mt-1 ${theme.label}`}>{stat.label}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {stat.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bento Grid: Summary (7 cols) + Seeking Role & Languages (5 cols) */}
        <div
          ref={bentoRef}
          className="reveal-group-stagger grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Main Summary Card (7 cols) */}
          <div className="reveal-child lg:col-span-7 glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between">
            <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-400/25">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    Academic Foundation &amp; Engineering Focus
                  </h3>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  {aboutData.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-indigo-500/15 flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-400/20 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                  AI / ML Modeling
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-200/80 dark:border-cyan-400/20 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                  Full-Stack Web Apps
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-400/20 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  DIGITOPIA 4th / 6,500+
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Seeking Role + Languages (5 cols) */}
          <div className="reveal-child lg:col-span-5 flex flex-col gap-5">
            <div className="glass-card glass-card-hover rounded-3xl p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-400/25">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <h4 className="font-heading text-xs uppercase tracking-wider font-bold text-slate-900 dark:text-white">
                    What I&apos;m Looking For
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {personalInfo.seekingRole}
                </p>
              </div>
            </div>

            <div className="glass-card glass-card-hover rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-3.5">
                <div className="p-2 rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300 border border-violet-200 dark:border-violet-400/25">
                  <Globe2 className="w-4 h-4" />
                </div>
                <h4 className="font-heading text-xs uppercase tracking-wider font-bold text-slate-900 dark:text-white">
                  Languages
                </h4>
              </div>

              <div className="space-y-3">
                {aboutData.languages.map((lang) => (
                  <div key={lang.name} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-800 dark:text-white">
                        {lang.name}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">{lang.level}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-[#0D1122] overflow-hidden">
                      <div
                        style={{ width: `${lang.proficiencyPercent}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
