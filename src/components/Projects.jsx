import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Clock, Layers } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import ProjectPreview from './ProjectPreview';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Selected"
          highlight="Projects"
          description="Six end-to-end builds across Generative AI, Full-Stack MERN, Machine Learning, IoT, and AWS Cloud—grounded in real repository code."
        />

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter projects"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] glass-panel'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-sky-500 shadow-lg shadow-purple-500/25"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group glass-panel rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1.5"
              >
                {/* Visual Preview Header */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-left w-full relative overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                  aria-label={`Open architecture details for ${project.title}`}
                >
                  <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                    <ProjectPreview type={project.previewType} title={project.title} />
                  </div>
                </button>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-purple-600 dark:text-sky-300">
                      {project.category}
                    </span>
                    {project.githubVerified ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 border border-emerald-500/20">
                        Verified
                      </span>
                    ) : (
                      <span
                        title={project.githubPlaceholderHint}
                        className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/12 text-amber-600 dark:text-amber-300 border border-amber-500/20"
                      >
                        <Clock className="w-2.5 h-2.5" />
                        URL Pending
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-display font-bold text-[var(--text-primary)] group-hover:text-purple-600 dark:group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-muted)] mt-0.5">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3 flex-1">
                    {project.summary}
                  </p>

                  {/* Tech Stack Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-black/[0.04] dark:bg-white/[0.06] text-[var(--text-primary)] border border-[var(--glass-border)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="px-2 py-1 rounded-lg text-[11px] font-mono text-[var(--text-muted)]">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 pt-4 border-t border-[var(--glass-border)] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-sky-300 hover:underline cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Architecture
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-black/[0.05] dark:bg-white/[0.07] hover:bg-purple-500/15 text-[var(--text-primary)] border border-[var(--glass-border)] transition-colors"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        Code
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        title={project.githubPlaceholderHint}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20 cursor-pointer"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        Add Link
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Architecture Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
