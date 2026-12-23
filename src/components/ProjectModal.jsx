import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import ProjectPreview from './ProjectPreview';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl glass-strong border border-purple-500/30 shadow-2xl relative"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              className="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <ProjectPreview type={project.previewType} title={project.title} />

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-purple-500/12 text-purple-600 dark:text-purple-300 border border-purple-500/25">
                    {project.category}
                  </span>
                  {project.githubVerified ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25">
                      Verified Repository
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-amber-500/12 text-amber-600 dark:text-amber-300 border border-amber-500/25">
                      <Clock className="w-3 h-3" />
                      GitHub Link Placeholder
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]"
                >
                  {project.title}
                </h3>
                <p className="text-sm font-medium gradient-text">{project.subtitle}</p>
                <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Verified Features */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-500" />
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {project.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-sky-400 mt-2 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-sky-400" />
                  Implementation &amp; Architecture
                </h4>
                <div className="space-y-2">
                  {project.architecture.map((step, i) => (
                    <div
                      key={i}
                      className="rounded-xl p-3 bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] text-xs sm:text-sm text-[var(--text-secondary)] flex gap-3"
                    >
                      <span className="font-mono text-purple-600 dark:text-sky-300 font-semibold shrink-0">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-purple-400" />
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-purple-500/10 text-[var(--text-primary)] border border-purple-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-4 border-t border-[var(--glass-border)] flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-violet-600 to-sky-500 hover:brightness-110 shadow-lg shadow-purple-500/25 transition-all"
                  >
                    <FaGithub className="w-4 h-4" />
                    View on GitHub
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    {project.githubPlaceholderHint || 'Editable GitHub URL placeholder'}
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto px-4 py-2.5 rounded-xl text-sm font-medium glass-panel text-[var(--text-primary)] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
