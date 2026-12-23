import { motion } from 'framer-motion';
import { Briefcase, Calendar, Sparkles } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Internships() {
  return (
    <section id="internships" className="py-20 sm:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internship"
          highlight="Timeline"
          description="Practical industry exposure across Agentic AI, Python Full-Stack Development, and Applied Artificial Intelligence."
        />

        <div className="relative">
          {/* Vertical Gradient Spine */}
          <div
            className="hidden md:block absolute left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-purple-500 via-violet-500/70 to-sky-400 rounded-full opacity-45"
            aria-hidden="true"
          />
          <div
            className="md:hidden absolute left-5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-purple-500 via-violet-500/70 to-sky-400 rounded-full opacity-45"
            aria-hidden="true"
          />

          <div className="space-y-8 md:space-y-12">
            {INTERNSHIPS.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="relative grid md:grid-cols-2 gap-6 items-center"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute left-5 md:left-1/2 -translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 z-10 w-10 h-10 rounded-full p-[2px] bg-gradient-to-br ${item.accent} shadow-lg shadow-purple-500/30`}
                  >
                    <div className="w-full h-full rounded-full bg-[var(--bg-primary)] flex items-center justify-center text-purple-600 dark:text-sky-300">
                      <Briefcase className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Container positioned alternating on desktop */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:pr-10' : 'md:col-start-2 md:pl-10'
                    }`}
                  >
                    <div className="glass-panel rounded-3xl p-6 sm:p-7 hover:-translate-y-1 relative overflow-hidden group">
                      {/* Accent top glow line */}
                      <div
                        className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${item.accent} opacity-75`}
                        aria-hidden="true"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/20">
                          <Sparkles className="w-3 h-3" />
                          {item.track}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)]">
                          <Calendar className="w-3 h-3" />
                          {item.period}
                        </span>
                      </div>

                      <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold gradient-text mt-0.5">
                        {item.organization}
                      </p>

                      <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-black/[0.04] dark:bg-white/[0.06] text-[var(--text-primary)] border border-[var(--glass-border)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
