import { motion } from 'framer-motion';
import { Award, Briefcase, ExternalLink, Rocket, ShieldCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  Trophy,
  Briefcase,
  Rocket,
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones"
          title="Achievements &"
          highlight="Certifications"
          description="Verified academic performance, hands-on engineering builds, and internship completion tracks."
        />

        {/* Metric Bento Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Trophy;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel rounded-3xl p-7 relative overflow-hidden group hover:-translate-y-1"
              >
                <div
                  className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${item.accent} opacity-15 blur-2xl group-hover:opacity-25 transition-opacity`}
                  aria-hidden="true"
                />
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.accent} p-[1.5px] mb-5`}
                >
                  <div className="w-full h-full rounded-[14.5px] bg-[var(--bg-primary)] flex items-center justify-center text-[var(--text-primary)]">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-bold gradient-text">
                    {item.metric}
                  </span>
                  {item.suffix && (
                    <span className="text-sm font-mono text-[var(--text-muted)]">
                      {item.suffix}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-lg font-display font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications / Internship Tracks */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-panel rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-500/15 text-purple-600 dark:text-sky-300 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
                  Internship Tracks &amp; Certifications
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Credential verification links can be added anytime in{' '}
                  <code className="font-mono text-[11px] text-purple-600 dark:text-sky-300">
                    src/data/portfolioData.js
                  </code>
                </p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="rounded-2xl p-5 bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] hover:border-purple-500/40 transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-purple-600 dark:text-purple-300">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {cert.category}
                    </span>
                  </div>
                  <h4 className="text-base font-display font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h4>
                  <p className="text-sm font-medium gradient-text mt-0.5">{cert.issuer}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--glass-border)]">
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    {cert.status}
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-sky-300 hover:underline"
                    >
                      Verify
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
