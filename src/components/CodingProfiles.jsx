import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, FolderGit2, GitFork, Users } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { PROFILE } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const FALLBACK_GH = {
  public_repos: 19,
  followers: 1,
  repos: [
    {
      name: 'college-rag-chatbot',
      language: 'Python',
      html_url: 'https://github.com/chukkaprasanna/college-rag-chatbot',
      description: 'AI-powered college query system using RAG, LLMs, and semantic search over college documents.',
    },
    {
      name: 'HirePrep_ai',
      language: 'Python',
      html_url: 'https://github.com/chukkaprasanna/HirePrep_ai',
      description: 'AI interview preparation platform with aptitude tests, voice, and vision analysis.',
    },
    {
      name: 'churn_prediction',
      language: 'Python',
      html_url: 'https://github.com/chukkaprasanna/churn_prediction',
      description: 'Customer churn prediction pipeline with preprocessing and GridSearchCV tuning.',
    },
    {
      name: 'Credexa',
      language: 'JavaScript',
      html_url: 'https://github.com/chukkaprasanna/Credexa',
      description: 'AI-driven dynamic underwriting using alternative data.',
    },
  ],
};

export default function CodingProfiles() {
  const [ghData, setGhData] = useState(FALLBACK_GH);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=4`,
            { signal: controller.signal }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) return;
        const userJson = await userRes.json();
        const reposJson = await reposRes.json();

        setGhData({
          public_repos: typeof userJson.public_repos === 'number' ? userJson.public_repos : 19,
          followers: typeof userJson.followers === 'number' ? userJson.followers : 1,
          repos: Array.isArray(reposJson) && reposJson.length > 0 ? reposJson : FALLBACK_GH.repos,
        });
        setIsLive(true);
      } catch {
        // Gracefully keep verified fallback snapshot
      }
    }

    loadGitHub();
    return () => controller.abort();
  }, []);

  return (
    <section id="profiles" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Coding Profiles"
          title="Code &"
          highlight="Problem Solving"
          description="Explore my open-source repositories on GitHub and algorithmic practice on LeetCode."
        />

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* GitHub Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-purple-500/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/25 to-sky-500/25 border border-purple-500/30 flex items-center justify-center text-[var(--text-primary)]">
                    <FaGithub className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
                        GitHub
                      </h3>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25">
                        {isLive ? 'Live API' : 'Verified Snapshot'}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[var(--text-muted)]">
                      @{PROFILE.githubUsername}
                    </p>
                  </div>
                </div>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-sky-500 hover:brightness-110 transition-all shadow-md shadow-purple-500/20"
                >
                  Visit GitHub
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="rounded-2xl p-4 bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] flex items-center gap-3">
                  <FolderGit2 className="w-5 h-5 text-purple-500 dark:text-sky-400" />
                  <div>
                    <div className="text-2xl font-display font-bold gradient-text">
                      {ghData.public_repos}
                    </div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      Public Repos
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl p-4 bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] flex items-center gap-3">
                  <Users className="w-5 h-5 text-sky-500 dark:text-purple-400" />
                  <div>
                    <div className="text-2xl font-display font-bold gradient-text">
                      {ghData.followers}
                    </div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      Followers
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Repos */}
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3">
                Recently Updated Repositories
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {ghData.repos.slice(0, 4).map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl p-4 bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] hover:border-purple-500/40 transition-all flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--text-primary)] group-hover:text-purple-600 dark:group-hover:text-sky-300 truncate">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-sky-400 shrink-0" />
                    </div>
                    {repo.description && (
                      <p className="text-[12px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                        {repo.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2 text-[10px] font-mono text-[var(--text-muted)]">
                      <GitFork className="w-3 h-3" />
                      <span>{repo.language || 'Code'}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* LeetCode Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-amber-500/12 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sky-500/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500">
                  <SiLeetcode className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
                    LeetCode
                  </h3>
                  <p className="text-xs font-mono text-[var(--text-muted)]">
                    @{PROFILE.leetcodeUsername}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Practicing Data Structures, Algorithms, and problem-solving patterns consistently to strengthen interview readiness and write cleaner, faster code.
              </p>

              {/* Focus Topics */}
              <div className="mt-6">
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-amber-500" />
                  Core Practice Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Arrays & Strings',
                    'Hash Maps',
                    'Two Pointers',
                    'Trees & Graphs',
                    'Dynamic Programming',
                    'SQL Queries',
                  ].map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-black/[0.04] dark:bg-white/[0.05] text-[var(--text-primary)] border border-[var(--glass-border)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--glass-border)]">
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-amber-500 via-purple-600 to-sky-500 hover:brightness-110 shadow-lg shadow-purple-500/20 transition-all"
              >
                <SiLeetcode className="w-4 h-4" />
                View Live LeetCode Profile
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="mt-2.5 text-center text-[11px] text-[var(--text-muted)]">
                Opens verified profile directly for live solved counts &amp; submissions.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
