import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Binary,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  GitFork,
  Layers,
  MessageSquareCode,
  Network,
  Puzzle,
  Server,
  Sparkles,
  TerminalSquare,
  Webhook,
  Wind,
  Wrench,
} from 'lucide-react'
import {
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaReact,
} from 'react-icons/fa6'
import { skillCategories } from '../data/portfolioData'
import { BentoCard } from './BentoGrid'
import { SectionHeader } from './SectionHeader'

const CATEGORY_META = {
  'dsa-programming': {
    icon: TerminalSquare,
    badge: 'text-[#C4B5FD] bg-[#8B5CF6]/12 border-[#8B5CF6]/30',
  },
  'backend-ai': {
    icon: Server,
    badge: 'text-[#60A5FA] bg-[#3B82F6]/12 border-[#3B82F6]/30',
  },
  frontend: {
    icon: Layers,
    badge: 'text-[#C4B5FD] bg-[#8B5CF6]/12 border-[#8B5CF6]/30',
  },
  tools: {
    icon: Wrench,
    badge: 'text-[#60A5FA] bg-[#3B82F6]/12 border-[#3B82F6]/30',
  },
}

const TECH_ICONS = {
  java: { icon: FaJava, color: 'text-orange-400', ring: 'border-orange-400/25 bg-orange-400/10' },
  structures: { icon: Binary, color: 'text-[#C4B5FD]', ring: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/12' },
  algorithms: { icon: Cpu, color: 'text-[#60A5FA]', ring: 'border-[#3B82F6]/30 bg-[#3B82F6]/12' },
  solving: { icon: Puzzle, color: 'text-emerald-300', ring: 'border-emerald-400/25 bg-emerald-400/10' },
  dp: { icon: Layers, color: 'text-[#A1A1B5]', ring: 'border-white/10 bg-white/5' },
  trees: { icon: GitFork, color: 'text-teal-300', ring: 'border-teal-400/25 bg-teal-400/10' },
  graphs: { icon: Network, color: 'text-[#A78BFA]', ring: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/12' },
  recursion: { icon: GitFork, color: 'text-teal-300', ring: 'border-teal-400/25 bg-teal-400/10' },
  complexity: { icon: Cpu, color: 'text-[#60A5FA]', ring: 'border-[#3B82F6]/30 bg-[#3B82F6]/12' },
  backend: { icon: Server, color: 'text-[#60A5FA]', ring: 'border-[#3B82F6]/30 bg-[#3B82F6]/12' },
  api: { icon: Webhook, color: 'text-cyan-300', ring: 'border-cyan-400/25 bg-cyan-400/10' },
  database: { icon: Database, color: 'text-sky-300', ring: 'border-sky-400/25 bg-sky-400/10' },
  llm: { icon: Sparkles, color: 'text-[#C4B5FD]', ring: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/12' },
  ai: { icon: BrainCircuit, color: 'text-[#A78BFA]', ring: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/12' },
  prompt: { icon: MessageSquareCode, color: 'text-blue-300', ring: 'border-blue-400/25 bg-blue-400/10' },
  react: { icon: FaReact, color: 'text-[#60A5FA]', ring: 'border-[#3B82F6]/30 bg-[#3B82F6]/12' },
  javascript: { icon: FaJs, color: 'text-yellow-300', ring: 'border-yellow-300/25 bg-yellow-300/10' },
  html: { icon: FaHtml5, color: 'text-orange-500', ring: 'border-orange-500/25 bg-orange-500/10' },
  css: { icon: FaCss3Alt, color: 'text-blue-400', ring: 'border-blue-400/25 bg-blue-400/10' },
  tailwind: { icon: Wind, color: 'text-cyan-300', ring: 'border-cyan-300/25 bg-cyan-300/10' },
  git: { icon: FaGitAlt, color: 'text-rose-400', ring: 'border-rose-400/25 bg-rose-400/10' },
  github: { icon: FaGithub, color: 'text-white', ring: 'border-white/20 bg-white/10' },
  vscode: { icon: Code2, color: 'text-sky-400', ring: 'border-sky-400/25 bg-sky-400/10' },
  intellij: { icon: Code2, color: 'text-orange-300', ring: 'border-orange-300/25 bg-orange-300/10' },
  postman: { icon: Webhook, color: 'text-orange-400', ring: 'border-orange-400/25 bg-orange-400/10' },
  compass: { icon: Database, color: 'text-emerald-300', ring: 'border-emerald-300/25 bg-emerald-300/10' },
  docker: { icon: Server, color: 'text-sky-300', ring: 'border-sky-300/25 bg-sky-300/10' },
  vercel: { icon: Layers, color: 'text-white', ring: 'border-white/20 bg-white/10' },
  render: { icon: Network, color: 'text-[#A78BFA]', ring: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/12' },
}

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  ...skillCategories.map((cat) => ({ id: cat.id, label: cat.title })),
]

export function Skills() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeFilter)

  return (
    <section id="skills" tabIndex={-1} className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Skills"
            title="Core stack & areas of exploration."
            description="Organized by focus — clearly distinguishing technologies I use regularly from areas I am actively exploring, with zero arbitrary percentages."
          />

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="mb-10 flex flex-wrap gap-1.5 rounded-2xl border border-white/8 bg-[#11111D]/80 p-1.5 sm:mb-12"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                    selected ? 'text-white' : 'text-[#A1A1B5] hover:text-white'
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl border border-[#8B5CF6]/45 bg-gradient-to-r from-[#8B5CF6]/25 to-[#3B82F6]/20"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const meta = CATEGORY_META[category.id]
              const CategoryIcon = meta?.icon ?? Code2

              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{
                    duration: 0.32,
                    delay: activeFilter === 'all' ? idx * 0.04 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={activeFilter !== 'all' ? 'md:col-span-2' : ''}
                >
                  <BentoCard reveal={false} className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${meta?.badge ?? 'border-white/10 bg-white/5 text-white'}`}
                        >
                          <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#C4B5FD]">
                          {category.statusLabel}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {category.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1B5]">
                        {category.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {category.items.map((skill) => {
                        const tech = TECH_ICONS[skill.iconKey]
                        const TechIcon = tech?.icon ?? Code2
                        const isExploring = skill.mode === 'exploring'
                        const isDsa = category.id === 'dsa-programming'
                        return (
                          <motion.div
                            key={skill.name}
                            whileHover={{ y: -2 }}
                            transition={{ duration: 0.18 }}
                            className={`group flex items-center justify-between gap-2.5 rounded-2xl border border-white/8 bg-[#0B0B15]/80 px-3.5 py-3 transition-colors duration-200 ${
                              isDsa
                                ? 'hover:border-white/16 hover:bg-[#131325]'
                                : 'hover:border-[#8B5CF6]/40 hover:bg-[#141425]'
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${tech?.ring ?? 'border-white/10 bg-white/5'}`}
                              >
                                <TechIcon
                                  className={`h-4 w-4 ${tech?.color ?? 'text-white'}`}
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="truncate text-sm font-semibold text-white">
                                {skill.name}
                              </span>
                            </div>

                            {isExploring ? (
                              <span className="shrink-0 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2 py-0.5 font-mono text-[10px] text-[#93C5FD]">
                                Exploring
                              </span>
                            ) : null}
                          </motion.div>
                        )
                      })}
                    </div>
                  </BentoCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
