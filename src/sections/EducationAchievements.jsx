import React, { memo } from 'react';
import {
  Sparkles,
  GraduationCap,
  Trophy,
  Award,
  BookOpen,
  ExternalLink,
  Calendar,
  MapPin,
  CheckCircle2,
  Medal,
} from 'lucide-react';
import { educationData, awardsData, certificatesData } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default memo(function EducationAchievements() {
  const eduRef = useScrollReveal();
  const awardsRef = useScrollReveal();
  const certsRef = useScrollReveal();

  return (
    <section
      id="education-achievements"
      className="relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center sm:text-left space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-600 dark:text-cyan-400 uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Excellence &amp; Recognition</span>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white section-title-wrap">
              Education &amp; Achievements
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl pt-2">
            Computer Science degree, national innovation honors, and specialized engineering
            certifications.
          </p>
        </div>

        {/* Two-Column Grid: Education (Left) & Awards (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Column 1: Education Card (6 cols) */}
          <div
            ref={eduRef}
            className="reveal-item lg:col-span-6 glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-indigo-500/15">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-400/25">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs uppercase font-semibold text-slate-500 dark:text-slate-400 tracking-wider">
                        Higher Education
                      </span>
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        {educationData.degree}
                      </h3>
                    </div>
                  </div>

                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/20 dark:text-cyan-300 dark:border-indigo-400/35">
                    GPA {educationData.gpa}
                  </span>
                </div>

                {/* Institution & Metadata */}
                <div className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <p className="font-bold text-slate-900 dark:text-white text-base">
                    {educationData.institution}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                      {educationData.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                      {educationData.period}
                    </span>
                  </div>
                </div>

                {/* Coursework Tags */}
                <div>
                  <h4 className="font-heading text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-3">
                    Relevant Coursework
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {educationData.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100/90 dark:bg-[#0D1122] text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-indigo-500/20 hover:border-indigo-400 dark:hover:border-cyan-400/50 hover:text-indigo-700 dark:hover:text-cyan-300 transition-colors select-none"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-indigo-500/15 flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                <span>Graduation Project: GenoScene (Grade A+)</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              </div>
            </div>
          </div>

          {/* Column 2: Awards & Honors (6 cols) */}
          <div
            ref={awardsRef}
            className="reveal-item lg:col-span-6 glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between border border-amber-300/70 dark:border-amber-500/30 relative"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500" />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between relative z-10">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-amber-500/15">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 shadow-sm">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs uppercase font-bold text-amber-600 dark:text-amber-400 tracking-wider">
                        National Recognition
                      </span>
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        Awards &amp; Honors
                      </h3>
                    </div>
                  </div>

                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30">
                    Top 4 Nationwide
                  </span>
                </div>

                {/* Award Details */}
                {awardsData.map((award, aIdx) => (
                  <div key={aIdx} className="space-y-4">
                    <div className="space-y-1">
                      <h4 className="font-heading text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Medal className="w-5 h-5 text-amber-500 dark:text-amber-400 shrink-0" />
                        <span>
                          {award.title} — {award.event}
                        </span>
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        {award.issuer} •{' '}
                        <span className="text-slate-500 dark:text-slate-400">{award.date}</span>
                      </p>
                    </div>

                    {/* Highlight Banner */}
                    <div className="p-3.5 rounded-xl bg-amber-50/90 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 text-xs sm:text-sm text-amber-800 dark:text-amber-200 font-semibold">
                      ⚡ {award.highlight}
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-2.5 pt-1">
                      {award.details.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="relative z-10 mt-6 pt-4 border-t border-slate-200/80 dark:border-amber-500/15 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Presented before technical judges &amp; industry professionals</span>
                <Award className="w-4 h-4 text-amber-500 dark:text-amber-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Courses & Certifications */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-cyan-400 border border-indigo-200 dark:border-indigo-400/25">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                Professional Courses &amp; Certifications
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Continuous upskilling in full-stack web development and machine learning engineering
              </p>
            </div>
          </div>

          <div
            ref={certsRef}
            className="reveal-group-stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {certificatesData.map((cert, idx) => (
              <div
                key={cert.title + idx}
                className="reveal-child glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    {cert.period ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-[#0D1122] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-indigo-500/20 font-medium">
                        <Calendar className="w-3 h-3 text-indigo-600 dark:text-cyan-400" />
                        {cert.period}
                      </span>
                    ) : (
                      <span />
                    )}

                    {cert.status === 'In Progress' && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-50 text-cyan-700 border border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-400/30">
                        In Progress
                      </span>
                    )}
                  </div>

                  <h4 className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors leading-snug">
                    {cert.title}
                  </h4>

                  {cert.provider && (
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                      {cert.provider}
                    </p>
                  )}
                </div>

                {cert.certUrl && (
                  <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-indigo-500/15">
                    <a
                      href={cert.certUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-cyan-400 hover:underline"
                    >
                      <span>Verify Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});
