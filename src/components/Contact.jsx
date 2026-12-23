import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { PROFILE } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Contact({ onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify?.('Email copied to clipboard!');
      setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify?.(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Prasanna,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    onNotify?.('Opening your email client with the draft message!');
    setTimeout(() => setSubmitted(false), 4000);
  };

  const socialCards = [
    {
      label: 'LinkedIn',
      sub: 'Professional Network',
      href: PROFILE.links.linkedin,
      icon: FaLinkedinIn,
      color: 'text-sky-500',
    },
    {
      label: 'GitHub',
      sub: `@${PROFILE.githubUsername}`,
      href: PROFILE.links.github,
      icon: FaGithub,
      color: 'text-purple-500 dark:text-purple-300',
    },
    {
      label: 'LeetCode',
      sub: `@${PROFILE.leetcodeUsername}`,
      href: PROFILE.links.leetcode,
      icon: SiLeetcode,
      color: 'text-amber-500',
    },
    {
      label: 'Resume',
      sub: 'View / Download PDF',
      href: PROFILE.links.resumeView,
      icon: FileText,
      color: 'text-emerald-500',
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something"
          highlight="Impactful"
          description="Interested in collaborating, discussing AI/ML & Full-Stack roles, or hiring for internships? Reach out anytime."
        />

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card with Copy Action */}
            <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-500/20 to-sky-500/20 border border-purple-500/25 flex items-center justify-center text-purple-600 dark:text-sky-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Direct Email
                    </p>
                    <a
                      href={PROFILE.links.email}
                      className="mt-1 block text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-purple-600 dark:hover:text-sky-300 break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 w-9 h-9 rounded-xl glass-panel flex items-center justify-center text-[var(--text-secondary)] hover:text-purple-600 dark:hover:text-sky-300 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-[var(--glass-border)] flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <MapPin className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                <span>{PROFILE.location} • Open to Remote &amp; On-Site Roles</span>
              </div>
            </div>

            {/* Social Links Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {socialCards.map(({ label, sub, href, icon: Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel rounded-2xl p-4 hover:-translate-y-0.5 flex flex-col gap-2.5 group"
                >
                  <div
                    className={`w-9 h-9 rounded-xl bg-black/[0.04] dark:bg-white/[0.05] border border-[var(--glass-border)] flex items-center justify-center ${color} group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-display font-bold text-[var(--text-primary)]">
                      {label}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)] truncate">{sub}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-4 h-4 text-purple-500 dark:text-sky-400" />
              <h3 className="text-lg sm:text-xl font-display font-bold text-[var(--text-primary)]">
                Send a Message
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full rounded-xl px-4 py-3 text-sm bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15 transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full rounded-xl px-4 py-3 text-sm bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="AI/ML Role / Internship / Collaboration"
                  className="w-full rounded-xl px-4 py-3 text-sm bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about the opportunity, project, or question..."
                  className="w-full rounded-xl px-4 py-3 text-sm bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15 transition-all resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-[11px] text-[var(--text-muted)]">
                  Submits directly via your default mail app to{' '}
                  <span className="font-mono">{PROFILE.email}</span>
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-violet-600 to-sky-500 hover:brightness-110 shadow-lg shadow-purple-500/25 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  {submitted ? (
                    <>
                      <Check className="w-4 h-4" />
                      Draft Ready
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
