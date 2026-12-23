import { motion } from 'framer-motion';
import { BookOpenCheck, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Education() {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const ratio = EDUCATION.cgpa / EDUCATION.scale;
  const dashOffset = circumference * (1 - ratio);

  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Foundation"
          description="Building strong theoretical depth in Artificial Intelligence, Machine Learning, and Computer Science."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl p-[1px] shimmer-border max-w-5xl mx-auto"
        >
          <div className="rounded-[23px] glass-strong p-7 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
            {/* Radial CGPA Ring */}
            <div className="md:col-span-4 flex flex-col items-center justify-center">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
                  <defs>
                    <linearGradient id="cgpaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    className="text-slate-200 dark:text-white/10"
                    strokeWidth="10"
                  />
                  <motion.circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="url(#cgpaGrad)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    whileInView={{ strokeDashoffset: dashOffset }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-display font-bold gradient-text">
                    {EDUCATION.cgpa.toFixed(2)}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    CGPA / {EDUCATION.scale}
                  </span>
                </div>
              </div>
              <span className="mt-3 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25">
                {EDUCATION.status}
              </span>
            </div>

            {/* Degree Info */}
            <div className="md:col-span-8">
              <div className="flex items-center gap-2 text-purple-600 dark:text-sky-300 text-sm font-mono mb-2">
                <GraduationCap className="w-4 h-4" />
                <span>Undergraduate Degree</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-base sm:text-lg font-medium gradient-text">
                {EDUCATION.specialization}
              </p>
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <MapPin className="w-4 h-4 text-purple-500 shrink-0" />
                {EDUCATION.institution}
              </p>

              {/* Focus Pills */}
              <div className="mt-6">
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3 flex items-center gap-1.5">
                  <BookOpenCheck className="w-3.5 h-3.5" />
                  Core Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-purple-500/8 dark:bg-white/[0.05] text-[var(--text-primary)] border border-[var(--glass-border)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
