import { motion } from 'framer-motion';
import { GraduationCap, Layers, Sparkles, Target } from 'lucide-react';
import { ABOUT } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  Sparkles,
  Layers,
  GraduationCap,
  Target,
};

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering"
          highlight="Intelligence & Scale"
          description="My journey across AI/ML, Generative AI, and full-stack software development."
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9 relative overflow-hidden"
          >
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-purple-500/12 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <h3 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)] mb-5 leading-snug">
              {ABOUT.lead}
            </h3>
            <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {ABOUT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </motion.div>

          {/* Bento Highlight Grid */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {ABOUT.highlights.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Sparkles;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-panel rounded-2xl p-5 flex items-start gap-4 group hover:-translate-y-0.5"
                >
                  <div className="w-11 h-11 rounded-xl shrink-0 bg-gradient-to-br from-purple-500/20 to-sky-500/20 border border-purple-500/25 flex items-center justify-center text-purple-600 dark:text-sky-300 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm sm:text-[15px] font-medium text-[var(--text-primary)] leading-snug">
                      {item.value}
                    </p>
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
