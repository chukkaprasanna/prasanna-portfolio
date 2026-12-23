import {
  Activity,
  Bot,
  Briefcase,
  Cloud,
  FileText,
  Mic,
  Refrigerator,
  Sparkles,
  TrendingDown,
} from 'lucide-react';

/**
 * Bespoke CSS/SVG UI preview headers for each of the 6 projects.
 * Eliminates fragile external stock images and instantly tells each project's story.
 */
export default function ProjectPreview({ type, title }) {
  if (type === 'skyle') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#140c29] via-[#171238] to-[#0a1c38] p-4 flex flex-col justify-between">
        <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-purple-500/30 blur-2xl" />
        <div className="absolute -left-8 bottom-0 w-32 h-32 rounded-full bg-sky-500/25 blur-2xl" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-purple-200">
            <Briefcase className="w-3 h-3" /> MERN Marketplace
          </span>
          <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-full">
            JWT Auth
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-2 my-2">
          {[
            { label: 'Proposals', val: 'Submit', color: 'border-purple-400/30 bg-purple-500/15' },
            { label: 'Projects', val: 'CRUD', color: 'border-sky-400/30 bg-sky-500/15' },
            { label: 'Roles', val: '2 Types', color: 'border-emerald-400/30 bg-emerald-500/15' },
          ].map((stat) => (
            <div key={stat.label} className={`rounded-xl border ${stat.color} p-2 text-center backdrop-blur-sm`}>
              <div className="text-[11px] font-bold text-white">{stat.val}</div>
              <div className="text-[9px] text-slate-300">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2 backdrop-blur-sm">
          <span className="text-[11px] font-medium text-white/90 truncate">{title} Dashboard</span>
          <div className="flex gap-1">
            <span className="w-8 h-1.5 rounded-full bg-purple-400/80" />
            <span className="w-5 h-1.5 rounded-full bg-sky-400/80" />
            <span className="w-3 h-1.5 rounded-full bg-emerald-400/80" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'hireprep') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#1d0b2d] via-[#18103a] to-[#0a233d] p-4 flex flex-col justify-between">
        <div className="absolute right-4 top-4 w-32 h-32 rounded-full bg-fuchsia-500/25 blur-2xl" />
        <div className="absolute left-0 bottom-0 w-36 h-24 rounded-full bg-sky-500/25 blur-2xl" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-fuchsia-200">
            <Mic className="w-3 h-3" /> Mock Interview AI
          </span>
          <span className="text-[10px] font-mono text-sky-300">llava-llama3:8b</span>
        </div>

        {/* Audio Waveform Bars */}
        <div className="relative z-10 flex items-center justify-center gap-1.5 h-14">
          {[32, 58, 86, 46, 94, 68, 42, 78, 52, 90, 62, 38, 72, 48].map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full bg-gradient-to-t from-purple-500 via-fuchsia-400 to-sky-300 opacity-85"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-1.5 text-[9px] font-mono text-center">
          <span className="py-1 rounded-lg bg-white/8 border border-white/10 text-purple-200">Aptitude</span>
          <span className="py-1 rounded-lg bg-white/8 border border-white/10 text-sky-200">Voice + NLP</span>
          <span className="py-1 rounded-lg bg-white/8 border border-white/10 text-fuchsia-200">Vision CV</span>
        </div>
      </div>
    );
  }

  if (type === 'rag') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#081b2e] via-[#12163b] to-[#1e0d33] p-4 flex flex-col justify-between">
        <div className="absolute -left-6 -top-8 w-36 h-36 rounded-full bg-cyan-400/25 blur-2xl" />
        <div className="absolute right-0 bottom-0 w-36 h-36 rounded-full bg-purple-500/25 blur-2xl" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-cyan-200">
            <Bot className="w-3 h-3" /> RAG Pipeline
          </span>
          <span className="text-[10px] font-mono text-purple-200">Gemini 2.5 Flash</span>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 my-1">
          {[
            { icon: FileText, label: 'PDFs' },
            { icon: Sparkles, label: 'MiniLM' },
            { icon: Activity, label: 'FAISS' },
            { icon: Bot, label: 'Gemini' },
          ].map((node, i, arr) => (
            <div key={node.label} className="flex items-center gap-1.5 flex-1">
              <div className="flex-1 rounded-xl bg-white/[0.07] border border-cyan-300/25 p-2 flex flex-col items-center gap-1">
                <node.icon className="w-3.5 h-3.5 text-cyan-300" />
                <span className="text-[9px] font-mono text-slate-200">{node.label}</span>
              </div>
              {i < arr.length - 1 && (
                <span className="w-2 h-[1.5px] bg-gradient-to-r from-cyan-400 to-purple-400 shrink-0" />
              )}
            </div>
          ))}
        </div>

        <div className="relative z-10 rounded-xl bg-white/[0.06] border border-white/10 px-3 py-1.5 text-[10px] text-slate-200 font-mono truncate">
          &gt; top-k=3 retrieval • chunk=500 • overlap=100
        </div>
      </div>
    );
  }

  if (type === 'churn') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#0b132b] via-[#131a42] to-[#082438] p-4 flex flex-col justify-between">
        <div className="absolute right-0 -top-6 w-36 h-36 rounded-full bg-blue-500/30 blur-2xl" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-sky-200">
            <TrendingDown className="w-3 h-3" /> ML Classification
          </span>
          <span className="text-[10px] font-mono text-indigo-200">GridSearchCV</span>
        </div>

        {/* SVG Chart Visual */}
        <svg className="relative z-10 w-full h-20" viewBox="0 0 280 80" fill="none">
          <defs>
            <linearGradient id="churnArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 68 C40 60, 60 28, 100 34 C140 40, 165 14, 210 22 C240 28, 260 12, 280 8 L280 80 L0 80 Z"
            fill="url(#churnArea)"
          />
          <path
            d="M0 68 C40 60, 60 28, 100 34 C140 40, 165 14, 210 22 C240 28, 260 12, 280 8"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="100" cy="34" r="3.5" fill="#c084fc" />
          <circle cx="210" cy="22" r="3.5" fill="#38bdf8" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-slate-300">
          <span>StandardScaler + LabelEncoder</span>
          <span className="text-cyan-300">cv=5</span>
        </div>
      </div>
    );
  }

  if (type === 'fridge') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#071f24] via-[#0d1f3a] to-[#121633] p-4 flex flex-col justify-between">
        <div className="absolute -right-8 bottom-0 w-36 h-36 rounded-full bg-emerald-500/25 blur-2xl" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-emerald-200">
            <Refrigerator className="w-3 h-3" /> Smart Appliance
          </span>
          <span className="text-[10px] font-mono text-cyan-200">IoT Concept</span>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-white/[0.06] border border-emerald-400/25 p-2.5">
            <div className="text-[10px] text-emerald-300 font-mono">Freshness</div>
            <div className="text-xs font-semibold text-white mt-0.5">Expiry Alerts</div>
          </div>
          <div className="rounded-xl bg-white/[0.06] border border-cyan-400/25 p-2.5">
            <div className="text-[10px] text-cyan-300 font-mono">Inventory</div>
            <div className="text-xs font-semibold text-white mt-0.5">Low-Stock Sync</div>
          </div>
        </div>

        <div className="relative z-10 rounded-xl bg-white/[0.06] border border-white/10 px-3 py-1.5 text-[10px] font-mono text-slate-200 flex items-center justify-between">
          <span>Recipe Suggestions</span>
          <span className="text-emerald-300">Available Items</span>
        </div>
      </div>
    );
  }

  // aws event management
  return (
    <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#19112b] via-[#13183b] to-[#0a2335] p-4 flex flex-col justify-between">
      <div className="absolute left-6 top-2 w-36 h-36 rounded-full bg-amber-500/20 blur-2xl" />
      <div className="absolute right-0 bottom-0 w-36 h-36 rounded-full bg-sky-500/25 blur-2xl" />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-amber-200">
          <Cloud className="w-3 h-3" /> AWS Cloud App
        </span>
        <span className="text-[10px] font-mono text-sky-300">Campus Events</span>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-1.5 text-[10px] font-medium">
        {['Culturals', 'Hackathons', 'Sports', 'Workshops'].map((cat) => (
          <div
            key={cat}
            className="rounded-lg bg-white/[0.07] border border-white/12 px-2.5 py-1.5 text-slate-100 flex items-center justify-between"
          >
            <span>{cat}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          </div>
        ))}
      </div>

      <div className="relative z-10 text-[10px] font-mono text-slate-300 flex items-center justify-between">
        <span>Registration &amp; Scheduling</span>
        <span className="text-amber-300">AWS Ready</span>
      </div>
    </div>
  );
}
