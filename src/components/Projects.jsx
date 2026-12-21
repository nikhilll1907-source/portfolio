import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Image as ImageIcon,
  Kanban,
  MessageSquareText,
  Server,
  Sparkles,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { projectsData } from '../data/projectsData'
import { BentoCard, BentoGrid } from './BentoGrid'
import { SectionHeader } from './SectionHeader'

function TrellisPreview({ label }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020] p-4 sm:p-5">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(59,130,246,0.22),transparent_50%),radial-gradient(circle_at_88%_78%,rgba(139,92,246,0.2),transparent_48%)]"
        aria-hidden="true"
      />

      {/* Styled workspace preview representing verified Trellis architecture */}
      <div className="relative flex h-full flex-col justify-between gap-3 rounded-xl border border-white/10 bg-[#0F172A]/85 p-3.5 shadow-2xl backdrop-blur-sm">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#3B82F6] text-white">
              <Kanban className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-display text-xs font-semibold tracking-tight text-white">
              Trellis Workspace
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-2 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
              AI Assistant
            </span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-[#93C5FD]">
              <MessageSquareText className="h-2.5 w-2.5" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Mock schematic Kanban lanes (decorative) */}
        <div className="grid flex-1 grid-cols-3 gap-2.5" aria-hidden="true">
          {[
            { title: 'To Do', accent: 'bg-slate-400/50', cards: [true, true] },
            { title: 'In Progress', accent: 'bg-[#3B82F6]', cards: [true, false] },
            { title: 'Done', accent: 'bg-emerald-400', cards: [true] },
          ].map((col) => (
            <div
              key={col.title}
              className="flex flex-col gap-2 rounded-lg border border-white/[0.06] bg-white/[0.025] p-2"
            >
              <div className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${col.accent}`} />
                <span className="font-mono text-[9px] font-medium text-[#A1A1B5]">
                  {col.title}
                </span>
              </div>
              {col.cards.map((wide, idx) => (
                <div
                  key={idx}
                  className="space-y-1.5 rounded-md border border-white/8 bg-[#162036]/90 p-2"
                >
                  <div
                    className={`h-1.5 rounded-full bg-white/25 ${wide ? 'w-4/5' : 'w-3/5'}`}
                  />
                  <div className="h-1 w-1/2 rounded-full bg-white/12" />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Footer badge */}
        <div className="flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0A0F1D]/90 px-3 py-1 font-mono text-[10px] text-[#CBD5E1]">
            <ImageIcon className="h-3 w-3 text-[#60A5FA]" aria-hidden="true" />
            {label}
          </span>
        </div>
      </div>
    </div>
  )
}

function PlaceholderPreview({ style, accent, label }) {
  const isBlue = accent === 'blue'
  const glowColor = isBlue
    ? 'from-[#3B82F6]/22 via-[#8B5CF6]/10 to-transparent'
    : 'from-[#8B5CF6]/24 via-[#3B82F6]/10 to-transparent'
  const strokePrimary = isBlue ? '#60A5FA' : '#A78BFA'
  const strokeSecondary = isBlue ? '#8B5CF6' : '#3B82F6'

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A14]">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${glowColor}`}
        aria-hidden="true"
      />
      <div
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 400 250"
        className="relative h-full w-full opacity-80 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        {style === 'nodes' ? (
          <g fill="none" strokeWidth="1.4">
            <path
              d="M70 175 L150 95 L235 145 L325 70"
              stroke={strokePrimary}
              strokeOpacity="0.5"
              strokeDasharray="4 4"
            />
            <path
              d="M70 175 L195 190 L235 145 L330 185"
              stroke={strokeSecondary}
              strokeOpacity="0.4"
            />
            {[
              [70, 175],
              [150, 95],
              [235, 145],
              [325, 70],
              [195, 190],
              [330, 185],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="14"
                  fill="#11111D"
                  stroke={i % 2 === 0 ? strokePrimary : strokeSecondary}
                  strokeOpacity="0.6"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r="4.5"
                  fill={i % 2 === 0 ? strokePrimary : strokeSecondary}
                  fillOpacity="0.85"
                />
              </g>
            ))}
          </g>
        ) : (
          <g fill="none">
            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 7 }).map((__, col) => {
                const active = (row + col * 2) % 4 === 0
                const mid = (row * 3 + col) % 5 === 0
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={56 + col * 42}
                    y={48 + row * 40}
                    width="30"
                    height="26"
                    rx="6"
                    fill={active ? strokePrimary : mid ? strokeSecondary : 'white'}
                    fillOpacity={active ? 0.28 : mid ? 0.14 : 0.035}
                    stroke={active ? strokePrimary : 'white'}
                    strokeOpacity={active ? 0.5 : 0.08}
                  />
                )
              })
            )}
          </g>
        )}
      </svg>

      <div className="absolute inset-x-3 bottom-3 flex items-center justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0C0C16]/88 px-3 py-1 font-mono text-[11px] text-[#C8C8DA] backdrop-blur-md">
          <ImageIcon className="h-3 w-3 text-[#A78BFA]" aria-hidden="true" />
          {label}
        </span>
      </div>
    </div>
  )
}

export function Projects({ onPlaceholderAction }) {
  const handleProjectLink = (project, kind) => (event) => {
    const url =
      kind === 'github'
        ? project.githubUrl
        : kind === 'backend'
          ? project.backendGithubUrl
          : project.liveUrl
    if (!url) {
      event.preventDefault()
      onPlaceholderAction(
        `${kind === 'github' ? 'GitHub' : 'Live Demo'} placeholder for "${project.title}": add your URL in src/data/projectsData.js.`
      )
    }
  }

  return (
    <section id="projects" tabIndex={-1} className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Projects"
            title="Featured work & next slots."
            description="Highlighting my deployed full-stack & AI project-management application, verified from the live deployment and public repositories."
          />
          <div className="mb-10 hidden items-center gap-2 rounded-full border border-white/10 bg-[#11111D]/80 px-4 py-2 font-mono text-xs text-[#A1A1B5] sm:mb-12 lg:inline-flex">
            <FolderGit2 className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            <span>src/data/projectsData.js</span>
          </div>
        </div>

        <BentoGrid>
          {projectsData.map((project, index) => {
            const isHero = project.layout === 'hero'

            if (isHero) {
              return (
                <BentoCard
                  key={project.id}
                  as="article"
                  delay={0.02}
                  className="group md:col-span-12 p-6 sm:p-8"
                >
                  <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-9">
                    <div className="lg:col-span-6">
                      <TrellisPreview label={project.previewLabel} />
                    </div>

                    <div className="flex flex-col justify-between gap-5 lg:col-span-6">
                      <div>
                        <div className="mb-3 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/35 bg-[#3B82F6]/12 px-3 py-1 font-mono text-[11px] font-medium text-[#93C5FD]">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                              aria-hidden="true"
                            />
                            {project.status}
                          </span>
                          {project.subtitle ? (
                            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#A1A1B5]">
                              {project.subtitle}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="text-2xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#E4DFFF] sm:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#A1A1B5] sm:text-base">
                          {project.summary}
                        </p>

                        {Array.isArray(project.highlights) && project.highlights.length > 0 ? (
                          <ul className="mt-4 space-y-2">
                            {project.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-snug text-[#D4D4E4]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-[#0B0B15] px-2.5 py-1 font-mono text-[11px] text-[#D4D4E4]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 border-t border-white/8 pt-4">
                        <motion.a
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#8B5CF6]/20 transition-shadow hover:shadow-[#8B5CF6]/35 sm:text-sm"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </motion.a>

                        {project.githubUrl ? (
                          <motion.a
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.98 }}
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/15 sm:text-sm"
                          >
                            <FaGithub className="h-4 w-4" aria-hidden="true" />
                            <span>Frontend Repo</span>
                          </motion.a>
                        ) : null}

                        {project.backendGithubUrl ? (
                          <motion.a
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.98 }}
                            href={project.backendGithubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/15 sm:text-sm"
                          >
                            <Server className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                            <span>Backend Repo</span>
                          </motion.a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </BentoCard>
              )
            }

            return (
              <BentoCard
                key={project.id}
                as="article"
                delay={index * 0.06}
                className="group flex flex-col justify-between gap-5 md:col-span-6"
              >
                <div className="flex flex-col gap-5">
                  <PlaceholderPreview
                    style={project.previewStyle}
                    accent={project.accent}
                    label={project.previewLabel}
                  />

                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#C4B5FD]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]"
                          aria-hidden="true"
                        />
                        {project.status}
                      </span>
                      <span className="font-mono text-[11px] text-[#6E6E85]">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#E4DFFF] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1B5] sm:text-[15px]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-white/8 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/8 bg-[#0B0B15] px-2.5 py-1 font-mono text-[11px] text-[#D4D4E4]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <motion.a
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      href={project.githubUrl || `#${project.id}-github`}
                      target={project.githubUrl ? '_blank' : undefined}
                      rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                      onClick={handleProjectLink(project, 'github')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/15"
                    >
                      <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </motion.a>

                    <motion.a
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      href={project.liveUrl || `#${project.id}-demo`}
                      target={project.liveUrl ? '_blank' : undefined}
                      rel={project.liveUrl ? 'noopener noreferrer' : undefined}
                      onClick={handleProjectLink(project, 'live')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 px-3.5 py-2 text-xs font-medium text-[#BFDBFE] transition-colors hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/22 hover:text-white"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </motion.a>
                  </div>
                </div>
              </BentoCard>
            )
          })}
        </BentoGrid>
      </div>
    </section>
  )
}
