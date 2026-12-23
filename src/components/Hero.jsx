import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  ExternalLink,
  Mail,
  Sparkles,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const socials = [
    { icon: FaGithub, label: 'GitHub', href: PROFILE.links.github },
    { icon: FaLinkedinIn, label: 'LinkedIn', href: PROFILE.links.linkedin },
    { icon: SiLeetcode, label: 'LeetCode', href: PROFILE.links.leetcode },
    { icon: Mail, label: 'Email', href: PROFILE.links.email },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Aurora Background Blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-24 w-[30rem] h-[30rem] rounded-full bg-purple-600/20 dark:bg-purple-600/24 blur-[120px] animate-float-slow" />
        <div className="absolute top-1/4 -right-24 w-[32rem] h-[32rem] rounded-full bg-sky-500/18 dark:bg-sky-500/20 blur-[130px] animate-float-reverse" />
        <div className="absolute -bottom-32 left-1/3 w-[28rem] h-[28rem] rounded-full bg-violet-700/15 dark:bg-blue-700/20 blur-[120px] animate-float-slow" />
        <div className="absolute inset-0 bg-grid-pattern opacity-80" />
        {/* Soft vignette fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-primary)]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            {PROFILE.availability}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.06]"
        >
          Hi, I&apos;m{' '}
          <span className="block sm:inline gradient-text">{PROFILE.name}</span>
        </motion.h1>

        {/* Cycling Role Line */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-5 h-10 sm:h-11 flex items-center justify-center"
        >
          <span className="inline-flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-display font-medium text-[var(--text-secondary)]">
            <Sparkles className="w-5 h-5 text-purple-500 dark:text-sky-400 shrink-0" />
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.roles[roleIndex]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-[var(--text-primary)] font-semibold"
              >
                {PROFILE.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed"
        >
          {PROFILE.heroSummary}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-violet-600 to-sky-500 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5 transition-all"
          >
            Explore Projects
            <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </a>

          <a
            href={PROFILE.links.resumeView}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold glass-panel text-[var(--text-primary)] hover:-translate-y-0.5"
          >
            <ExternalLink className="w-4 h-4 text-purple-500 dark:text-sky-400" />
            View Resume
          </a>

          <a
            href={PROFILE.links.resumeDownload}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download Resume"
            title="Download Resume"
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-semibold glass-panel text-[var(--text-primary)] hover:-translate-y-0.5 hover:text-purple-500 dark:hover:text-sky-300"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download</span>
          </a>
        </motion.div>

        {/* Social Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-9 flex items-center justify-center gap-3"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mr-1">
            Connect
          </span>
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              title={label}
              className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-[var(--text-secondary)] hover:text-purple-600 dark:hover:text-sky-300 hover:-translate-y-0.5 transition-all"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
