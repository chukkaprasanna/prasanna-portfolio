import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, highlight, description, align = 'center' }) {
  const isLeft = align === 'left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${isLeft ? 'text-left max-w-2xl' : 'text-center max-w-2xl mx-auto'}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full text-xs font-mono uppercase tracking-[0.18em] text-purple-600 dark:text-purple-300 bg-purple-500/10 border border-purple-500/25">
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-sky-400" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.12]">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
