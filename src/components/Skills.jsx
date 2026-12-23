import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CloudUpload, Cpu, Database, HardDrive, Layers, Server, Sparkles } from 'lucide-react';
import {
  FaAws,
  FaBootstrap,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaJs,
  FaNodeJs,
  FaPython,
  FaReact,
} from 'react-icons/fa';
import {
  SiExpress,
  SiFlask,
  SiGooglegemini,
  SiJsonwebtokens,
  SiLangchain,
  SiMongodb,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiScikitlearn,
  SiVite,
} from 'react-icons/si';
import { SKILL_CATEGORIES, SKILLS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const ICON_COMPONENTS = {
  python: FaPython,
  javascript: FaJs,
  sql: FaDatabase,
  java: FaJava,
  react: FaReact,
  html: FaHtml5,
  css: FaCss3Alt,
  bootstrap: FaBootstrap,
  node: FaNodeJs,
  express: SiExpress,
  flask: SiFlask,
  jwt: SiJsonwebtokens,
  langchain: SiLangchain,
  faiss: Database,
  gemini: SiGooglegemini,
  ollama: Sparkles,
  sklearn: SiScikitlearn,
  pandas: SiPandas,
  opencv: SiOpencv,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  aws: FaAws,
  s3: HardDrive,
  ec2: Server,
  deploy: CloudUpload,
  git: FaGitAlt,
  vite: SiVite,
  postman: SiPostman,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills &"
          highlight="Technologies"
          description="Languages, frameworks, AI/ML tooling, databases, and cloud platforms used across my projects."
        />

        {/* Filter Pills */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12"
          role="tablist"
          aria-label="Skill categories"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] glass-panel'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-sky-500 shadow-lg shadow-purple-500/25"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => {
              const Icon = ICON_COMPONENTS[skill.icon] || Cpu;
              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.25 }}
                  className="group glass-panel rounded-2xl p-4 flex items-center gap-3 hover:-translate-y-1 relative overflow-hidden"
                >
                  <div
                    className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center bg-black/[0.04] dark:bg-white/[0.05] border border-[var(--glass-border)] group-hover:scale-110 transition-transform"
                    style={{ color: skill.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {skill.name}
                    </p>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] truncate">
                      {skill.category}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Capability Summary Strip */}
        <div className="mt-12 grid sm:grid-cols-3 gap-4">
          {[
            {
              icon: Sparkles,
              title: 'Generative AI & RAG',
              text: 'LangChain pipelines, FAISS vector retrieval, Gemini & Ollama.',
            },
            {
              icon: Layers,
              title: 'Full-Stack Engineering',
              text: 'MERN stack (MongoDB, Express, React, Node), Flask REST APIs, JWT auth, responsive UI.',
            },
            {
              icon: Database,
              title: 'Data, ML & Cloud',
              text: 'Scikit-learn preprocessing & GridSearchCV tuning, SQL, PostgreSQL, MongoDB, and AWS (S3, EC2 & deployment).',
            },
          ].map((cap) => (
            <div key={cap.title} className="glass-panel rounded-2xl p-5 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-purple-500/12 text-purple-600 dark:text-sky-300 flex items-center justify-center shrink-0">
                <cap.icon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-display font-bold text-[var(--text-primary)]">
                  {cap.title}
                </h4>
                <p className="mt-1 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                  {cap.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
