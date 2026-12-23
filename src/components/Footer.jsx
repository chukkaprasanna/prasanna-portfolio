import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { icon: FaGithub, label: 'GitHub', href: PROFILE.links.github },
    { icon: FaLinkedinIn, label: 'LinkedIn', href: PROFILE.links.linkedin },
    { icon: SiLeetcode, label: 'LeetCode', href: PROFILE.links.leetcode },
    { icon: Mail, label: 'Email', href: PROFILE.links.email },
  ];

  return (
    <footer className="relative border-t border-[var(--glass-border)] bg-black/[0.02] dark:bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          {/* Brand */}
          <div className="md:col-span-5 text-center md:text-left">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display font-bold text-xl text-[var(--text-primary)]"
            >
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-sky-400 p-[1.5px]">
                <span className="w-full h-full rounded-[10px] bg-[var(--bg-primary)] flex items-center justify-center text-xs gradient-text">
                  {PROFILE.initials}
                </span>
              </span>
              <span>
                {PROFILE.name}
                <span className="gradient-text">.</span>
              </span>
            </a>
            <p className="mt-2.5 text-xs sm:text-sm text-[var(--text-secondary)] max-w-sm mx-auto md:mx-0">
              {PROFILE.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
            {NAV_ITEMS.filter((item) =>
              ['about', 'skills', 'internships', 'projects', 'contact'].includes(item.id)
            ).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs sm:text-sm text-[var(--text-secondary)] hover:text-purple-600 dark:hover:text-sky-300 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Socials + Back to Top */}
          <div className="md:col-span-3 flex items-center justify-center md:justify-end gap-2.5">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="w-9 h-9 rounded-xl glass-panel flex items-center justify-center text-[var(--text-secondary)] hover:text-purple-600 dark:hover:text-sky-300 transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-sky-500 text-white flex items-center justify-center hover:brightness-110 shadow-md shadow-purple-500/20 transition-all cursor-pointer ml-1"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--glass-border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <p>© {CURRENT_YEAR} {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono">
            Built with React, Vite, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
