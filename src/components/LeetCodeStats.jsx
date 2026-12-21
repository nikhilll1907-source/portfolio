import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Flame,
  RefreshCw,
  Trophy,
  Zap,
} from 'lucide-react'
import { FaJava } from 'react-icons/fa6'
import { SiLeetcode } from 'react-icons/si'
import { personalInfo } from '../data/portfolioData'
import { useLeetCodeStats } from '../hooks/useLeetCodeStats'
import {
  buildHeatmapWeeks,
  getHeatmapIntensity,
} from '../services/leetcodeService'
import { BentoCard, BentoGrid } from './BentoGrid'
import { SectionHeader } from './SectionHeader'

const HEATMAP_LEVEL_CLASSES = [
  'bg-white/[0.045] border-white/[0.05]',
  'bg-[#8B5CF6]/25 border-[#8B5CF6]/35',
  'bg-[#8B5CF6]/50 border-[#8B5CF6]/55',
  'bg-[#3B82F6]/70 border-[#60A5FA]/70',
  'bg-gradient-to-br from-[#A78BFA] to-[#60A5FA] border-white/40',
]

function formatNumber(value) {
  if (!Number.isFinite(value)) return '—'
  return value.toLocaleString('en-US')
}

function formatDateTime(isoString) {
  if (!isoString) return 'Unavailable'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return 'Unavailable'
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function formatSubmissionDate(unixSeconds) {
  if (!Number.isFinite(unixSeconds)) return '—'
  const date = new Date(unixSeconds * 1000)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function LoadingSkeleton() {
  return (
    <BentoGrid>
      {[
        'md:col-span-5 h-56',
        'md:col-span-7 h-56',
        'md:col-span-4 h-36',
        'md:col-span-4 h-36',
        'md:col-span-4 h-36',
        'md:col-span-12 h-52',
      ].map((cls, idx) => (
        <div
          key={idx}
          className={`bento-card rounded-3xl p-6 animate-pulse ${cls}`}
          aria-hidden="true"
        >
          <div className="h-4 w-28 rounded-lg bg-white/10" />
          <div className="mt-5 h-9 w-24 rounded-xl bg-white/10" />
          <div className="mt-4 h-3 w-2/3 rounded-lg bg-white/[0.06]" />
        </div>
      ))}
    </BentoGrid>
  )
}

function ErrorFallback({ error, onRetry }) {
  return (
    <BentoCard className="flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
      <div className="flex items-start gap-4">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-400/12 text-amber-300">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display text-xl font-bold text-white">
            LeetCode snapshot unavailable
          </h3>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#A1A1B5]">
            {error ||
              'Could not load the latest statistics snapshot. No placeholder numbers are displayed.'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/18"
        >
          <RefreshCw className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
          <span>Retry</span>
        </button>

        <a
          href={personalInfo.social.leetcode.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/25"
        >
          <SiLeetcode className="h-4 w-4" aria-hidden="true" />
          <span>View My LeetCode Profile</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </BentoCard>
  )
}

export function LeetCodeStats() {
  const { status, data, isStale, error, retry } = useLeetCodeStats()
  const [hoveredDay, setHoveredDay] = useState(null)

  const heatmap = useMemo(() => {
    if (!data?.submissionCalendar) return null
    return buildHeatmapWeeks(data.submissionCalendar, 26)
  }, [data])

  const totalSolved = data?.totalSolved ?? 0
  const easyPct = totalSolved > 0 ? Math.round((data.easySolved / totalSolved) * 100) : 0
  const mediumPct = totalSolved > 0 ? Math.round((data.mediumSolved / totalSolved) * 100) : 0
  const hardPct = totalSolved > 0 ? Math.max(0, 100 - easyPct - mediumPct) : 0
  const javaShare =
    totalSolved > 0 && Number.isFinite(data?.javaSolved)
      ? Math.round((data.javaSolved / totalSolved) * 100)
      : null

  return (
    <section id="leetcode" tabIndex={-1} className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="LeetCode"
            title="Consistent problem solving."
            description={`Live public snapshot for ${personalInfo.leetcodeUsername}, synced automatically every 12 hours via GitHub Actions — never hardcoded.`}
          />

          <div className="mb-10 flex flex-wrap items-center gap-3 sm:mb-12">
            <a
              href={personalInfo.social.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#8B5CF6]/35"
            >
              <SiLeetcode className="h-4 w-4" aria-hidden="true" />
              <span>View My LeetCode Profile</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {status === 'loading' ? (
          <LoadingSkeleton />
        ) : status === 'error' || !data ? (
          <ErrorFallback error={error} onRetry={retry} />
        ) : (
          <>
            {/* Status & Last Updated Strip */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/8 bg-[#11111D]/70 px-4 py-3 text-xs text-[#A1A1B5]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[#D4D4E4]">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isStale ? 'bg-amber-400' : 'bg-emerald-400'
                    }`}
                    aria-hidden="true"
                  />
                  @{data.username}
                </span>

                {isStale ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-300">
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                    Cached / stale snapshot{error ? ' — refresh unavailable' : ''}
                  </span>
                ) : (
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    Automated GitHub Actions Sync
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1B5]">
                  <Clock className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                  Last updated: {formatDateTime(data.lastUpdated)}
                </span>
                <button
                  type="button"
                  onClick={retry}
                  aria-label="Reload LeetCode statistics snapshot"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#A1A1B5] transition-colors hover:border-[#8B5CF6]/45 hover:text-white"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <BentoGrid>
              {/* Total Solved Card */}
              <BentoCard className="relative flex flex-col justify-between overflow-hidden md:col-span-5">
                <div
                  className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#8B5CF6]/18 blur-3xl"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tracking-wider text-[#C4B5FD] uppercase">
                    Total Solved
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 text-[#C4B5FD]">
                    <SiLeetcode className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative z-10 mt-6">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
                      {formatNumber(data.totalSolved)}
                    </span>
                    {data.totalQuestions?.all ? (
                      <span className="font-mono text-sm text-[#A1A1B5]">
                        / {formatNumber(data.totalQuestions.all)}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm text-[#A1A1B5]">
                    Verified accepted problems on LeetCode.
                  </p>
                </div>
              </BentoCard>

              {/* Difficulty Distribution Card */}
              <BentoCard className="flex flex-col justify-between gap-6 md:col-span-7" delay={0.05}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-white">
                      Difficulty Distribution
                    </h3>
                    <p className="mt-1 text-sm text-[#A1A1B5]">
                      Breakdown across Easy, Medium, and Hard problems solved.
                    </p>
                  </div>
                  <Activity className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                </div>

                {/* Segmented Bar */}
                <div
                  className="flex h-3.5 w-full overflow-hidden rounded-full bg-white/[0.06] p-0.5"
                  role="img"
                  aria-label={`Difficulty breakdown: ${data.easySolved} Easy (${easyPct}%), ${data.mediumSolved} Medium (${mediumPct}%), ${data.hardSolved} Hard (${hardPct}%)`}
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: `${easyPct}%`, transformOrigin: 'left' }}
                    className="h-full rounded-l-full bg-emerald-400"
                  />
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: `${mediumPct}%`, transformOrigin: 'left' }}
                    className="h-full bg-[#F59E0B]"
                  />
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: `${hardPct}%`, transformOrigin: 'left' }}
                    className="h-full rounded-r-full bg-rose-400"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    {
                      label: 'Easy',
                      count: data.easySolved,
                      total: data.totalQuestions?.easy,
                      pct: easyPct,
                      dot: 'bg-emerald-400',
                      text: 'text-emerald-300',
                    },
                    {
                      label: 'Medium',
                      count: data.mediumSolved,
                      total: data.totalQuestions?.medium,
                      pct: mediumPct,
                      dot: 'bg-[#F59E0B]',
                      text: 'text-amber-300',
                    },
                    {
                      label: 'Hard',
                      count: data.hardSolved,
                      total: data.totalQuestions?.hard,
                      pct: hardPct,
                      dot: 'bg-rose-400',
                      text: 'text-rose-300',
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/8 bg-[#0B0B15]/80 p-3.5 sm:p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${item.dot}`}
                          aria-hidden="true"
                        />
                        <span className={`font-mono text-xs font-medium ${item.text}`}>
                          {item.label}
                        </span>
                      </div>
                      <p className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                        {formatNumber(item.count)}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#A1A1B5]">
                        {item.total ? `of ${formatNumber(item.total)}` : `${item.pct}%`}
                      </p>
                    </div>
                  ))}
                </div>
              </BentoCard>

              {/* Global Ranking & Contest Rating */}
              <BentoCard className="flex flex-col justify-between gap-4 md:col-span-4" delay={0.08}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tracking-wider text-[#60A5FA] uppercase">
                    Ranking &amp; Contest
                  </span>
                  <Trophy className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                </div>

                <div>
                  <p className="text-xs text-[#A1A1B5]">Global Ranking</p>
                  <p className="mt-1 font-display text-3xl font-bold text-white">
                    {data.ranking ? `#${formatNumber(data.ranking)}` : '—'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 border-t border-white/8 pt-3">
                  <div>
                    <p className="text-[11px] text-[#A1A1B5]">Contest Rating</p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                      {data.contestRating ? formatNumber(Math.round(data.contestRating)) : '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#A1A1B5]">Contests</p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                      {data.contestsAttended ?? '—'}
                    </p>
                  </div>
                </div>
              </BentoCard>

              {/* Java-Focused Problem Solving */}
              <BentoCard className="flex flex-col justify-between gap-4 md:col-span-4" delay={0.12}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tracking-wider text-[#C4B5FD] uppercase">
                    Java Focus
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-orange-400/25 bg-orange-400/10 text-orange-400">
                    <FaJava className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div>
                  <p className="text-xs text-[#A1A1B5]">Problems Solved in Java</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <p className="font-display text-3xl font-bold text-white">
                      {data.javaSolved !== null ? formatNumber(data.javaSolved) : '—'}
                    </p>
                    {javaShare !== null ? (
                      <span className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 px-2 py-0.5 font-mono text-[11px] text-[#C4B5FD]">
                        {javaShare}%
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-white/8 pt-3">
                  {Array.isArray(data.languageStats) && data.languageStats.length > 0 ? (
                    data.languageStats.slice(0, 3).map((lang) => (
                      <span
                        key={lang.languageName}
                        className="rounded-lg border border-white/8 bg-[#0B0B15] px-2.5 py-1 font-mono text-[11px] text-[#D4D4E4]"
                      >
                        {lang.languageName}: {formatNumber(lang.problemsSolved)}
                      </span>
                    ))
                  ) : (
                    <span className="font-mono text-xs text-[#A1A1B5]">
                      Language stats unavailable
                    </span>
                  )}
                </div>
              </BentoCard>

              {/* Active Days & Streak */}
              <BentoCard className="flex flex-col justify-between gap-4 md:col-span-4" delay={0.16}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tracking-wider text-[#60A5FA] uppercase">
                    Consistency
                  </span>
                  <Flame className="h-5 w-5 text-amber-400" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-[#A1A1B5]">Max Streak</p>
                    <p className="mt-1 font-display text-3xl font-bold text-white">
                      {data.streak !== null ? `${data.streak}d` : '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1B5]">Active Days</p>
                    <p className="mt-1 font-display text-3xl font-bold text-white">
                      {data.totalActiveDays !== null
                        ? formatNumber(data.totalActiveDays)
                        : '—'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t border-white/8 pt-3 font-mono text-[11px] text-[#A1A1B5]">
                  <Zap className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                  <span>
                    {heatmap
                      ? `${formatNumber(heatmap.totalSubmissionsInWindow)} submissions in last 26 weeks`
                      : 'Calendar activity unavailable'}
                  </span>
                </div>
              </BentoCard>

              {/* Submission Activity Heatmap */}
              {heatmap ? (
                <BentoCard className="md:col-span-12" delay={0.18}>
                  <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 text-[#C4B5FD]">
                        <CalendarDays className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                          Submission Activity Heatmap
                        </h3>
                        <p className="text-xs text-[#A1A1B5] sm:text-sm">
                          {hoveredDay
                            ? `${hoveredDay.count} submission${hoveredDay.count === 1 ? '' : 's'} on ${hoveredDay.label}`
                            : 'Last 26 weeks of public LeetCode submissions — hover or focus any tile to inspect.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1B5]">
                      <span>Less</span>
                      {HEATMAP_LEVEL_CLASSES.map((cls, level) => (
                        <span
                          key={level}
                          className={`h-3 w-3 rounded-[3px] border ${cls}`}
                          aria-hidden="true"
                        />
                      ))}
                      <span>More</span>
                    </div>
                  </div>

                  <div className="overflow-x-auto pb-2">
                    <div
                      className="inline-grid grid-flow-col gap-1.5"
                      role="grid"
                      aria-label="LeetCode submission activity over the last 26 weeks"
                    >
                      {heatmap.gridWeeks.map((week, wIdx) => (
                        <div key={wIdx} className="grid grid-rows-7 gap-1.5" role="row">
                          {week.map((day) => {
                            const level = day.isFuture
                              ? 0
                              : getHeatmapIntensity(day.count, heatmap.maxCount)
                            return (
                              <button
                                key={day.dateKey}
                                type="button"
                                disabled={day.isFuture}
                                onMouseEnter={() => setHoveredDay(day)}
                                onFocus={() => setHoveredDay(day)}
                                onMouseLeave={() => setHoveredDay(null)}
                                onBlur={() => setHoveredDay(null)}
                                aria-label={`${day.count} submission${day.count === 1 ? '' : 's'} on ${day.label}`}
                                className={`h-3.5 w-3.5 rounded-[4px] border transition-transform duration-150 hover:scale-125 focus-visible:scale-125 sm:h-4 sm:w-4 ${
                                  day.isFuture
                                    ? 'border-transparent bg-transparent'
                                    : HEATMAP_LEVEL_CLASSES[level]
                                }`}
                              />
                            )
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </BentoCard>
              ) : null}

              {/* Recent Accepted Submissions */}
              {Array.isArray(data.recentSubmissions) && data.recentSubmissions.length > 0 ? (
                <BentoCard className="md:col-span-12" delay={0.2}>
                  <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                        Recent Accepted Submissions
                      </h3>
                      <p className="mt-0.5 text-sm text-[#A1A1B5]">
                        Latest verified accepted problems from your public profile.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#6E6E85]">
                      {data.recentSubmissions.length} recent
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {data.recentSubmissions.slice(0, 8).map((sub) => (
                      <a
                        key={sub.id}
                        href={`https://leetcode.com/problems/${encodeURIComponent(sub.titleSlug)}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-[#0B0B15]/80 px-4 py-3.5 transition-all duration-200 hover:border-[#8B5CF6]/45 hover:bg-[#141425]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white group-hover:text-[#E4DFFF]">
                            {sub.title}
                          </p>
                          <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-[#A1A1B5]">
                            {sub.lang ? (
                              <span className="rounded-md border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-1.5 py-0.5 text-[#C4B5FD] uppercase">
                                {sub.lang}
                              </span>
                            ) : null}
                            <span>{formatSubmissionDate(sub.timestamp)}</span>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#A1A1B5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </BentoCard>
              ) : null}
            </BentoGrid>
          </>
        )}
      </div>
    </section>
  )
}
