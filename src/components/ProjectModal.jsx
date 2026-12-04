import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle,
  Calendar,
  UserCheck,
  Maximize2,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectModal({ project, isOpen, onClose }) {
  /** @type {[{ src: string, title?: string | null, caption?: string | null } | null, React.Dispatch<React.SetStateAction<{ src: string, title?: string | null, caption?: string | null } | null>>]} */
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center p-2 sm:p-4 pt-2 sm:pt-3 pb-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 dark:bg-[#04060E]/85 backdrop-blur-md z-0"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-5xl xl:max-w-6xl bg-white dark:bg-[#0D1122] rounded-3xl border border-slate-200 dark:border-indigo-500/30 shadow-2xl overflow-hidden z-10 mt-1 sm:mt-2 mb-4 max-h-[96vh] flex flex-col"
        >
          {/* Top Gradient Accent */}
          <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-400 shrink-0" />

          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b border-slate-200 dark:border-indigo-500/20">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/20 dark:text-cyan-300 dark:border-indigo-400/30">
                  {project.category}
                </span>
                {project.badge && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/20">
                    {project.badge}
                  </span>
                )}
                {project.honorBadge && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/20">
                    {project.honorBadge}
                  </span>
                )}
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {project.title}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Project Image */}
            {project.image && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-indigo-500/25 bg-slate-100 dark:bg-[#070913] shadow-sm">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto object-contain block rounded-2xl"
                  loading="eager"
                />
              </div>
            )}

            {/* Metadata Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-[#11162B] border border-slate-200/80 dark:border-indigo-500/20 text-xs text-slate-600 dark:text-slate-300">
              {project.role && (
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0" />
                  <span>
                    <strong className="text-slate-900 dark:text-white">Role:</strong> {project.role}
                  </span>
                </div>
              )}
              {project.period && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0" />
                  <span>
                    <strong className="text-slate-900 dark:text-white">Timeline:</strong>{' '}
                    {project.period}
                  </span>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h4 className="font-heading text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-2">
                Project Overview
              </h4>
              <p className="text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Bullet Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div>
                <h4 className="font-heading text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-3">
                  Key Accomplishments &amp; Contributions
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technologies */}
            <div>
              <h4 className="font-heading text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-2.5">
                Technologies &amp; Libraries
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#11162B] text-indigo-700 dark:text-cyan-300 border border-slate-200/80 dark:border-indigo-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* System Architecture Pipeline */}
            {project.pipelineSteps && project.pipelineSteps.length > 0 && (
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#11162B] border border-slate-200/80 dark:border-indigo-500/20 space-y-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                  <h4 className="font-heading text-xs uppercase tracking-wider text-slate-900 dark:text-white font-bold">
                    {project.pipelineTitle || 'System Architecture & Execution Pipeline'}
                  </h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {project.pipelineSteps.map((step, sIdx) => (
                    <div
                      key={step.step}
                      className="relative p-3.5 rounded-xl bg-white dark:bg-[#070913] border border-slate-200/90 dark:border-indigo-500/20 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-heading text-[11px] font-bold flex items-center justify-center">
                            {step.step}
                          </span>
                          <span className="text-[10px] uppercase font-semibold text-slate-400">
                            Stage {step.step}
                          </span>
                        </div>
                        <h5 className="font-heading text-xs font-bold text-slate-900 dark:text-white mb-0.5">
                          {step.title}
                        </h5>
                        {step.subtitle && (
                          <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-300 mb-1">
                            {step.subtitle}
                          </p>
                        )}
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                      {sIdx < project.pipelineSteps.length - 1 && (
                        <ChevronRight className="hidden lg:block w-3.5 h-3.5 text-indigo-500 dark:text-cyan-400 absolute -right-2.5 top-1/2 -translate-y-1/2 z-10" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Extensible Fields */}
            {project.problem && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#11162B] border border-slate-200/80 dark:border-indigo-500/20 space-y-1.5">
                <h4 className="font-heading text-xs uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-bold">
                  Problem Statement
                </h4>
                <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                  {project.problem}
                </p>
              </div>
            )}

            {project.myContribution && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#11162B] border border-slate-200/80 dark:border-indigo-500/20 space-y-1.5">
                <h4 className="font-heading text-xs uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-bold">
                  My Contribution
                </h4>
                <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                  {project.myContribution}
                </p>
              </div>
            )}

            {project.challenges && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#11162B] border border-amber-200 dark:border-amber-500/25 space-y-1.5">
                <h4 className="font-heading text-xs uppercase tracking-wider text-amber-600 dark:text-amber-300 font-bold">
                  Key Challenges
                </h4>
                <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                  {project.challenges}
                </p>
              </div>
            )}

            {project.learnings && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#11162B] border border-emerald-200 dark:border-emerald-500/25 space-y-1.5">
                <h4 className="font-heading text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-300 font-bold">
                  Key Learnings
                </h4>
                <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                  {project.learnings}
                </p>
              </div>
            )}

            {project.datasetInfo && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#11162B] border border-slate-200/80 dark:border-indigo-500/20 space-y-1.5">
                <h4 className="font-heading text-xs uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-bold">
                  Dataset Information
                </h4>
                <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                  {project.datasetInfo}
                </p>
              </div>
            )}

            {project.architectureNote && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#11162B] border border-slate-200/80 dark:border-indigo-500/20 space-y-1.5">
                <h4 className="font-heading text-xs uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-bold">
                  Architecture &amp; Design Notes
                </h4>
                <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                  {project.architectureNote}
                </p>
              </div>
            )}

            {/* Results & Metrics */}
            {(project.results ||
              (Array.isArray(project.metrics) && project.metrics.length > 0)) && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#11162B] border border-slate-200/80 dark:border-indigo-500/20 space-y-2.5">
                <h4 className="font-heading text-xs uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-bold">
                  Results &amp; Key Metrics
                </h4>
                {project.results && typeof project.results === 'string' && (
                  <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                    {project.results}
                  </p>
                )}
                {Array.isArray(project.metrics) && project.metrics.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                    {project.metrics.map((metric, mIdx) => (
                      <div
                        key={mIdx}
                        className="p-3 rounded-xl bg-white dark:bg-[#070913] border border-slate-200 dark:border-indigo-500/20 text-center"
                      >
                        <span className="block text-base sm:text-lg font-extrabold gradient-text-vibrant font-heading">
                          {metric.value}
                        </span>
                        <span className="text-[11px] text-slate-600 dark:text-slate-400">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Screenshot Gallery */}
            {project.gallery && Array.isArray(project.gallery) && project.gallery.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-heading text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                    Interface &amp; Visual Gallery
                  </h4>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Click image to inspect full size
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {project.gallery.map((item, gIdx) => {
                    const src = typeof item === 'string' ? item : item.image;
                    const title = typeof item === 'object' ? item.title : null;
                    const caption = typeof item === 'object' ? item.caption : null;
                    return (
                      <div
                        key={gIdx}
                        onClick={() => setSelectedGalleryImage({ src, title, caption })}
                        className="rounded-xl overflow-hidden border border-slate-200 dark:border-indigo-500/20 bg-slate-100 dark:bg-[#070913] group/gal cursor-pointer hover:border-indigo-400 dark:hover:border-cyan-400/50 transition-all flex flex-col justify-between shadow-sm"
                      >
                        <div className="relative aspect-video overflow-hidden">
                          <img
                            src={src}
                            alt={title || `${project.title} screenshot ${gIdx + 1}`}
                            className="w-full h-full object-cover object-top group-hover/gal:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover/gal:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="px-2.5 py-1 rounded-lg bg-white/95 dark:bg-[#0D1122]/95 text-[11px] font-semibold text-slate-900 dark:text-white flex items-center gap-1.5 shadow-md">
                              <Maximize2 className="w-3 h-3 text-indigo-600 dark:text-cyan-400" />{' '}
                              Inspect Full Size
                            </span>
                          </div>
                        </div>
                        {(title || caption) && (
                          <div className="p-3 bg-white dark:bg-[#11162B] border-t border-slate-200 dark:border-indigo-500/15">
                            {title && (
                              <p className="font-heading text-xs font-semibold text-slate-900 dark:text-white line-clamp-1">
                                {title}
                              </p>
                            )}
                            {caption && (
                              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                                {caption}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {(project.githubUrl || project.liveUrl) && (
            <div className="p-4 sm:p-6 border-t border-slate-200 dark:border-indigo-500/20 flex flex-wrap justify-end gap-3 bg-slate-50/80 dark:bg-[#0A0D1C]">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white hover:bg-slate-100 dark:bg-[#11162B] dark:hover:bg-[#161D38] text-slate-800 dark:text-white border border-slate-200 dark:border-indigo-500/30 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Source Code</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-sm transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Live Demo</span>
                </a>
              )}
            </div>
          )}
        </motion.div>

        {/* Fullscreen Gallery Lightbox */}
        {selectedGalleryImage && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8 bg-slate-950/90 backdrop-blur-lg"
            onClick={() => setSelectedGalleryImage(null)}
          >
            <div
              className="relative max-w-5xl w-full flex flex-col items-center max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedGalleryImage(null)}
                className="absolute -top-10 right-0 p-2 text-slate-300 hover:text-white transition-colors focus:outline-none cursor-pointer"
                aria-label="Close image preview"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="w-full max-h-[75vh] flex items-center justify-center overflow-hidden rounded-2xl border border-indigo-400/30 shadow-2xl bg-[#0D1122]">
                <img
                  src={selectedGalleryImage.src}
                  alt={selectedGalleryImage.title || 'Full Preview'}
                  className="max-w-full max-h-[75vh] object-contain"
                />
              </div>
              {selectedGalleryImage.title && (
                <h5 className="font-heading text-sm sm:text-base font-bold text-white mt-3 text-center">
                  {selectedGalleryImage.title}
                </h5>
              )}
              {selectedGalleryImage.caption && (
                <p className="text-xs sm:text-sm text-slate-300 mt-1 text-center max-w-2xl leading-relaxed">
                  {selectedGalleryImage.caption}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </AnimatePresence>,
    document.body
  );
}
