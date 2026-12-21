import {
  BrainCircuit,
  BookOpen,
  Blocks,
  Code2,
  Compass,
  Database,
  GraduationCap,
  Heart,
  Layers,
  Quote,
  TerminalSquare,
  Trophy,
  UserRound,
} from 'lucide-react'
import { FaJava, FaJs, FaPython } from 'react-icons/fa6'
import { aboutContent } from '../data/portfolioData'
import { BentoCard, BentoGrid } from './BentoGrid'
import { SectionHeader } from './SectionHeader'

const LANGUAGE_ICONS = {
  Java: { icon: FaJava, color: 'text-orange-400', bg: 'bg-orange-400/10 border-orange-400/25' },
  MySQL: { icon: Database, color: 'text-cyan-300', bg: 'bg-cyan-300/10 border-cyan-300/25' },
  JavaScript: { icon: FaJs, color: 'text-yellow-300', bg: 'bg-yellow-300/10 border-yellow-300/25' },
  Python: { icon: FaPython, color: 'text-sky-400', bg: 'bg-sky-400/10 border-sky-400/25' },
}

const INTEREST_ICONS = [TerminalSquare, Layers, Code2, BrainCircuit]

const PERSONAL_INTEREST_ICONS = {
  Cricket: Trophy,
  'Software Architecture': Blocks,
  'Problem Solving': Code2,
  'Continuous Learning': BookOpen,
}

export function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow={aboutContent.eyebrow}
          title={aboutContent.heading}
          description="Student developer at NIT Patna focused on algorithmic problem-solving in Java, backend architecture, and AI-powered applications."
        />

        {/* Balanced asymmetric Bento composition: 7+5 / 5+7 / 7+5 */}
        <BentoGrid>
          {/* 1. About Me (Large) */}
          <BentoCard className="flex flex-col justify-between gap-6 md:col-span-7" delay={0.02}>
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 text-[#C4B5FD]">
                  <UserRound className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-[#6E6E85]">01 / BIO</span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {aboutContent.aboutMe.title}
              </h3>

              <div className="mt-4 space-y-3.5 text-base leading-relaxed text-[#A1A1B5]">
                {aboutContent.aboutMe.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {aboutContent.aboutMe.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-[#D4D4E4]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* 2. Education – NIT Patna */}
          <BentoCard
            className="relative flex flex-col justify-between overflow-hidden md:col-span-5"
            delay={0.08}
          >
            <div
              className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#3B82F6]/16 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#3B82F6]/30 bg-[#3B82F6]/12 text-[#60A5FA]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-[#6E6E85]">02 / EDU</span>
              </div>

              <p className="font-mono text-xs tracking-wider text-[#60A5FA] uppercase">
                {aboutContent.education.title}
              </p>
              <h3 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {aboutContent.education.institution}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#D4D4E4]">
                {aboutContent.education.subtitle}
              </p>
            </div>

            <div className="relative z-10 mt-6 rounded-2xl border border-dashed border-white/12 bg-[#0B0B15]/75 p-4">
              <p className="font-mono text-[11px] tracking-wide text-[#A78BFA] uppercase">
                {aboutContent.education.noteLabel}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1B5]">
                {aboutContent.education.note}
              </p>
            </div>
          </BentoCard>

          {/* 3. Programming Languages */}
          <BentoCard className="flex flex-col justify-between gap-6 md:col-span-5" delay={0.12}>
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 text-[#C4B5FD]">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-[#6E6E85]">03 / STACK</span>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {aboutContent.languages.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1B5]">
                {aboutContent.languages.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {aboutContent.languages.items.map((lang) => {
                const meta = LANGUAGE_ICONS[lang.name]
                const Icon = meta?.icon ?? Code2
                return (
                  <div
                    key={lang.name}
                    className="group/lang flex items-center gap-3 rounded-2xl border border-white/8 bg-[#0C0C17]/80 px-3.5 py-3 transition-all duration-200 hover:border-[#8B5CF6]/40 hover:bg-[#141425]"
                  >
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${meta?.bg ?? 'border-white/10 bg-white/5'}`}
                    >
                      <Icon
                        className={`h-4 w-4 transition-transform duration-200 group-hover/lang:scale-110 ${meta?.color ?? 'text-white'}`}
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <span className="block truncate text-sm font-semibold text-white">
                        {lang.name}
                      </span>
                      <span className="block truncate font-mono text-[10px] text-[#A1A1B5]">
                        {lang.role}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </BentoCard>

          {/* 4. Current Interests */}
          <BentoCard className="flex flex-col justify-between gap-6 md:col-span-7" delay={0.16}>
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#3B82F6]/30 bg-[#3B82F6]/12 text-[#60A5FA]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-[#6E6E85]">04 / FOCUS</span>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {aboutContent.interests.title}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {aboutContent.interests.items.map((item, idx) => {
                const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length]
                const isPurple = item.accent === 'purple'
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/8 bg-[#0C0C17]/75 p-4 transition-colors duration-200 hover:border-white/16 hover:bg-[#131324]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${isPurple ? 'text-[#A78BFA]' : 'text-[#60A5FA]'}`}
                        aria-hidden="true"
                      />
                      <h4 className="text-sm font-semibold text-white">{item.label}</h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1B5]">
                      {item.detail}
                    </p>
                  </div>
                )
              })}
            </div>
          </BentoCard>

          {/* 5. Developer Philosophy */}
          <BentoCard
            className="relative flex flex-col justify-between gap-6 overflow-hidden md:col-span-7"
            delay={0.2}
          >
            <div
              className="pointer-events-none absolute -right-14 -bottom-14 h-52 w-52 rounded-full bg-[#8B5CF6]/14 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 text-[#C4B5FD]">
                <Quote className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-xs text-[#6E6E85]">05 / MINDSET</span>
            </div>

            <div className="relative z-10">
              <p className="font-mono text-xs tracking-wider text-[#C4B5FD] uppercase">
                {aboutContent.philosophy.title}
              </p>
              <blockquote className="mt-3 font-display text-2xl leading-snug font-bold tracking-tight text-white sm:text-3xl">
                &ldquo;
                <span className="text-gradient-accent">
                  {aboutContent.philosophy.quote}
                </span>
                &rdquo;
              </blockquote>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1B5] sm:text-base">
                {aboutContent.philosophy.description}
              </p>
            </div>
          </BentoCard>

          {/* 6. Personal Interests */}
          <BentoCard className="flex flex-col justify-between gap-5 md:col-span-5" delay={0.24}>
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#3B82F6]/30 bg-[#3B82F6]/12 text-[#60A5FA]">
                  <Heart className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-[#6E6E85]">06 / LIFE</span>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {aboutContent.personalInterests.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1B5]">
                {aboutContent.personalInterests.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {aboutContent.personalInterests.items.map((item) => {
                const Icon = PERSONAL_INTEREST_ICONS[item] ?? BookOpen
                return (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0C0C17]/80 px-3 py-1.5 text-xs font-medium text-[#D4D4E4]"
                  >
                    <Icon className="h-3 w-3 text-[#60A5FA]" aria-hidden="true" />
                    {item}
                  </span>
                )
              })}
            </div>
          </BentoCard>
        </BentoGrid>
      </div>
    </section>
  )
}
