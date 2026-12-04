import React, { useState, memo } from 'react';
import {
  Code2,
  Brain,
  Cpu,
  Server,
  Layout,
  Wrench,
  Sparkles,
  Layers,
  Bot,
  FileSpreadsheet,
} from 'lucide-react';
import { skillsData } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CATEGORY_ACCENTS = [
  {
    icon: 'bg-indigo-100 text-indigo-600 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25 group-hover:bg-indigo-600 group-hover:text-white',
    dot: 'bg-indigo-500 dark:bg-indigo-400',
    chipHover:
      'hover:border-indigo-400 dark:hover:border-indigo-400/60 hover:text-indigo-700 dark:hover:text-indigo-200',
    count: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  },
  {
    icon: 'bg-violet-100 text-violet-600 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/25 group-hover:bg-violet-600 group-hover:text-white',
    dot: 'bg-violet-500 dark:bg-violet-400',
    chipHover:
      'hover:border-violet-400 dark:hover:border-violet-400/60 hover:text-violet-700 dark:hover:text-violet-200',
    count: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
  },
  {
    icon: 'bg-cyan-100 text-cyan-700 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/25 group-hover:bg-cyan-600 group-hover:text-white',
    dot: 'bg-cyan-500 dark:bg-cyan-400',
    chipHover:
      'hover:border-cyan-400 dark:hover:border-cyan-400/60 hover:text-cyan-700 dark:hover:text-cyan-200',
    count: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300',
  },
  {
    icon: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25 group-hover:bg-emerald-600 group-hover:text-white',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
    chipHover:
      'hover:border-emerald-400 dark:hover:border-emerald-400/60 hover:text-emerald-700 dark:hover:text-emerald-200',
    count: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
  {
    icon: 'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/25 group-hover:bg-sky-600 group-hover:text-white',
    dot: 'bg-sky-500 dark:bg-sky-400',
    chipHover:
      'hover:border-sky-400 dark:hover:border-sky-400/60 hover:text-sky-700 dark:hover:text-sky-200',
    count: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
  },
  {
    icon: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25 group-hover:bg-amber-500 group-hover:text-white',
    dot: 'bg-amber-500 dark:bg-amber-400',
    chipHover:
      'hover:border-amber-400 dark:hover:border-amber-400/60 hover:text-amber-700 dark:hover:text-amber-200',
    count: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  },
  {
    icon: 'bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-500/15 dark:text-fuchsia-300 dark:border-fuchsia-400/25 group-hover:bg-fuchsia-600 group-hover:text-white',
    dot: 'bg-fuchsia-500 dark:bg-fuchsia-400',
    chipHover:
      'hover:border-fuchsia-400 dark:hover:border-fuchsia-400/60 hover:text-fuchsia-700 dark:hover:text-fuchsia-200',
    count: 'bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-500/15 dark:text-fuchsia-300',
  },
  {
    icon: 'bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-400/25 group-hover:bg-teal-600 group-hover:text-white',
    dot: 'bg-teal-500 dark:bg-teal-400',
    chipHover:
      'hover:border-teal-400 dark:hover:border-teal-400/60 hover:text-teal-700 dark:hover:text-teal-200',
    count: 'bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300',
  },
];

export default memo(function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const gridRef = useScrollReveal();

  const iconMap = {
    Code2,
    Brain,
    Cpu,
    Server,
    Layout,
    Wrench,
    Bot,
    FileSpreadsheet,
  };

  const categories = ['All', ...skillsData.map((c) => c.category)];

  const filteredCategories =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter((c) => c.category === selectedCategory);

  return (
    <section id="skills" className="relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-600 dark:text-cyan-400 uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Core Competencies</span>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white section-title-wrap">
                Skills &amp; Expertise
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl pt-2">
              Technical stack spanning machine learning, data science, backend APIs, and modern
              full-stack web engineering.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20'
                      : 'bg-white/90 dark:bg-[#0D1122] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200/90 dark:border-indigo-500/20 hover:border-indigo-300 dark:hover:border-indigo-400/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Symmetrical 4x2 Grid Layout of Skill Categories */}
        <div
          ref={gridRef}
          className="reveal-group-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {filteredCategories.map((group) => {
            const Icon = iconMap[group.icon] || Layers;
            const globalIdx = skillsData.findIndex((c) => c.category === group.category);
            const accent =
              CATEGORY_ACCENTS[(globalIdx >= 0 ? globalIdx : 0) % CATEGORY_ACCENTS.length];

            return (
              <div
                key={group.category}
                className="reveal-child glass-card glass-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between group"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`p-2 rounded-xl border transition-colors shrink-0 ${accent.icon}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight truncate">
                        {group.category}
                      </h3>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${accent.count}`}
                    >
                      {group.skills.length}
                    </span>
                  </div>

                  {/* Skill Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100/90 dark:bg-[#0D1122] text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-indigo-500/20 hover:-translate-y-0.5 transition-all select-none ${accent.chipHover}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full mr-1.5 opacity-85 ${accent.dot}`}
                        />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});
