import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ExternalLink,
  Trophy,
  Calendar,
  UserCheck,
  CheckCircle2,
  Maximize2,
  Layers,
  Terminal,
} from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { projectsData } from '../data/portfolio';
import ProjectModal from '../components/ProjectModal';
import { useScrollReveal } from '../hooks/useScrollReveal';

function FeaturedProjectCard({ project, onOpenModal }) {
  const cardRef = useScrollReveal();

  return (
    <div
      ref={cardRef}
      className="reveal-item glass-card glass-card-hover rounded-3xl overflow-hidden"
    >
      <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-400" />
      <div className="p-5 sm:p-7 space-y-6">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-indigo-500/15">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white bg-gradient-to-r from-indigo-600 to-violet-600">
                Featured · {project.category}
              </span>
              {project.badge && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25">
                  {project.badge}
                </span>
              )}
              {project.honorBadge && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30">
                  <Trophy className="w-3 h-3" />
                  {project.honorBadge}
                </span>
              )}
            </div>

            <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {project.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-[#0D1122] dark:hover:bg-[#161D38] text-slate-800 dark:text-white border border-slate-200 dark:border-indigo-500/30 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
            <button
              onClick={() => onOpenModal(project)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 dark:bg-white/5 dark:hover:bg-white/10 text-indigo-700 dark:text-cyan-300 border border-indigo-200 dark:border-indigo-400/25 transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Specs &amp; Pipeline</span>
            </button>
          </div>
        </div>

        {/* 2-Column Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 cols */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                <strong className="text-slate-800 dark:text-slate-200">Role:</strong> {project.role}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                <strong className="text-slate-800 dark:text-slate-200">Period:</strong>{' '}
                {project.period}
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {project.description}
            </p>

            <div className="space-y-2">
              {project.highlights.map((bullet, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-[#0D1122] text-indigo-700 dark:text-cyan-300 border border-slate-200/80 dark:border-indigo-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Preview + Compact 2x2 Metrics */}
          <div className="lg:col-span-5 space-y-4">
            {project.image && (
              <div
                onClick={() => onOpenModal(project)}
                className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-indigo-500/30 shadow-sm cursor-pointer group/img bg-slate-100 dark:bg-[#070913]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  width="800"
                  height="450"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain block transform group-hover/img:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-3">
                  <span className="text-[11px] font-semibold text-white flex items-center gap-1.5">
                    <Maximize2 className="w-3 h-3 text-cyan-300" /> Inspect specs &amp; pipeline
                  </span>
                </div>
              </div>
            )}

            {project.metrics && project.metrics.length > 0 && (
              <div className="grid grid-cols-2 gap-2.5">
                {project.metrics.map((m, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-3 rounded-xl bg-slate-50/95 dark:bg-[#0D1122] border border-slate-200/90 dark:border-indigo-500/20 text-center"
                  >
                    <p className="text-lg font-heading font-extrabold gradient-text-vibrant">
                      {m.value}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CompactProjectCard({ project, onOpenModal }) {
  const isAI = project.category === 'AI / ML';

  return (
    <div className="reveal-child glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between">
      <div>
        <div
          className={`h-1.5 w-full bg-gradient-to-r ${
            isAI
              ? 'from-indigo-600 via-violet-500 to-cyan-400'
              : 'from-cyan-500 via-indigo-500 to-violet-500'
          }`}
        />

        {/* Optional Top Preview Image OR Data-Driven Architecture Strip when no image */}
        {project.image ? (
          <div
            onClick={() => onOpenModal(project)}
            className="relative aspect-[16/9] overflow-hidden border-b border-slate-200/80 dark:border-indigo-500/15 bg-slate-100 dark:bg-[#070913] cursor-pointer group/img"
          >
            <img
              src={project.image}
              alt={project.title}
              width="800"
              height="450"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top transform group-hover/img:scale-[1.03] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent flex items-end justify-between p-3.5">
              <span className="text-[11px] font-semibold text-white flex items-center gap-1.5">
                <Maximize2 className="w-3 h-3 text-cyan-300" /> Preview
              </span>
            </div>
          </div>
        ) : (
          project.pipelineSteps &&
          project.pipelineSteps.length > 0 && (
            <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-slate-200/80 dark:border-indigo-500/15 bg-slate-50/75 dark:bg-[#0A0D1C]/75">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Core Architecture Modules
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {project.pipelineSteps.length} Stages
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {project.pipelineSteps.slice(0, 4).map((stage) => (
                  <div
                    key={stage.step}
                    className="px-3 py-2 rounded-xl bg-white dark:bg-[#11162B] border border-slate-200/80 dark:border-indigo-500/20"
                  >
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {stage.step}. {stage.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {stage.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )
        )}

        <div className="p-5 sm:p-6 space-y-4">
          {/* Badges & Meta */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white bg-gradient-to-r from-cyan-600 to-indigo-600">
                {project.category}
              </span>
              {project.badge && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25">
                  {project.badge}
                </span>
              )}
            </div>
            {!project.image && (
              <span className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-cyan-400 border border-indigo-200/70 dark:border-indigo-400/25">
                <Terminal className="w-4 h-4" />
              </span>
            )}
          </div>

          <div>
            <h3 className="font-heading text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {project.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-3">
              <span>{project.role}</span>
              <span>•</span>
              <span>{project.period}</span>
            </p>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {project.description}
          </p>

          <div className="space-y-2">
            {project.highlights.map((bullet, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.slice(0, 10).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-[#0D1122] text-indigo-700 dark:text-cyan-300 border border-slate-200/80 dark:border-indigo-500/20"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 10 && (
              <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-[#0D1122] text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-indigo-500/20">
                +{project.technologies.length - 10} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 sm:px-6 py-4 border-t border-slate-200/80 dark:border-indigo-500/15 bg-slate-50/70 dark:bg-[#0A0D1C]/60 flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => onOpenModal(project)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 dark:bg-white/5 dark:hover:bg-white/10 text-indigo-700 dark:text-cyan-300 border border-indigo-200 dark:border-indigo-400/25 transition-colors cursor-pointer"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Specs &amp; Pipeline</span>
        </button>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-[#0D1122] text-slate-800 dark:text-white border border-slate-200 dark:border-indigo-500/30"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default memo(function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const gridRef = useScrollReveal();

  const uniqueCategories = ['All', ...Array.from(new Set(projectsData.map((p) => p.category)))];

  const filteredProjects =
    selectedFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedFilter);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const gridProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Section Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-600 dark:text-cyan-400 uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Engineered Solutions</span>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white section-title-wrap">
                Featured Projects
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl pt-2">
              Click{' '}
              <strong className="text-slate-800 dark:text-slate-200">Specs &amp; Pipeline</strong>{' '}
              on any project to inspect its full system architecture.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white/90 dark:bg-[#0D1122] border border-slate-200/90 dark:border-indigo-500/20 shadow-sm self-start md:self-auto">
            {uniqueCategories.map((cat) => {
              const isActive = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedFilter(cat)}
                  className={`relative px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 shadow-sm"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Project Spotlight */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="space-y-8"
          >
            {featuredProjects.length > 0 && (
              <div className="space-y-6">
                {featuredProjects.map((project) => (
                  <FeaturedProjectCard
                    key={project.id}
                    project={project}
                    onOpenModal={setActiveModalProject}
                  />
                ))}
              </div>
            )}

            {/* Compact Multi-Column Project Grid */}
            {gridProjects.length > 0 && (
              <div
                ref={gridRef}
                className="reveal-group-stagger is-revealed grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
              >
                {gridProjects.map((project) => (
                  <CompactProjectCard
                    key={project.id}
                    project={project}
                    onOpenModal={setActiveModalProject}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Project Details & Pipeline Modal */}
      <ProjectModal
        project={activeModalProject}
        isOpen={!!activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
});
