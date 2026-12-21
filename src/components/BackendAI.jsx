import {
  BrainCircuit,
  CheckCircle2,
  Database,
  Server,
  Sparkles,
} from 'lucide-react'
import { backendAiFocus } from '../data/portfolioData'
import { BentoCard, BentoGrid } from './BentoGrid'
import { SectionHeader } from './SectionHeader'

export function BackendAI() {
  return (
    <section
      id="focus"
      tabIndex={-1}
      className="relative py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow={backendAiFocus.eyebrow}
          title={backendAiFocus.heading}
          description={backendAiFocus.description}
        />

        <BentoGrid>
          {/* Backend Engineering Card */}
          <BentoCard className="relative flex flex-col justify-between gap-6 overflow-hidden md:col-span-6">
            <div
              className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#3B82F6]/16 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 text-[#60A5FA]">
                  <Server className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#93C5FD]">
                  <Database className="h-3 w-3" aria-hidden="true" />
                  {backendAiFocus.backend.badge}
                </span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white">
                {backendAiFocus.backend.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1B5] sm:text-base">
                {backendAiFocus.backend.summary}
              </p>
            </div>

            <ul className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {backendAiFocus.backend.topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-[#0B0B15]/80 px-3.5 py-2.5 text-sm text-[#D4D4E4]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* AI-Powered Applications Card */}
          <BentoCard
            className="relative flex flex-col justify-between gap-6 overflow-hidden md:col-span-6"
            delay={0.08}
          >
            <div
              className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#8B5CF6]/18 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#C4B5FD]">
                  <BrainCircuit className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#C4B5FD]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {backendAiFocus.ai.badge}
                </span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white">
                {backendAiFocus.ai.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1B5] sm:text-base">
                {backendAiFocus.ai.summary}
              </p>
            </div>

            <ul className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {backendAiFocus.ai.topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-[#0B0B15]/80 px-3.5 py-2.5 text-sm text-[#D4D4E4]"
                >
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-[#A78BFA]"
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </BentoCard>
        </BentoGrid>
      </div>
    </section>
  )
}
