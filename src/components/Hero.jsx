import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowDownRight,
  ArrowRight,
  Code2,
  Cpu,
  GraduationCap,
  Sparkles,
  User,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { SiLeetcode } from 'react-icons/si'
import { heroInterests, personalInfo } from '../data/portfolioData'

const PARTICLES = [
  { id: 1, top: '18%', left: '12%', size: 4, delay: '0s', color: '#8B5CF6' },
  { id: 2, top: '28%', left: '78%', size: 3, delay: '1.6s', color: '#3B82F6' },
  { id: 3, top: '66%', left: '16%', size: 3, delay: '2.8s', color: '#3B82F6' },
  { id: 4, top: '74%', left: '84%', size: 4, delay: '0.9s', color: '#8B5CF6' },
  { id: 5, top: '42%', left: '48%', size: 2.5, delay: '3.4s', color: '#A78BFA' },
  { id: 6, top: '14%', left: '54%', size: 2.5, delay: '2.1s', color: '#60A5FA' },
]

function ProfileTiltCard({ ambientPaused }) {
  const cardRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [imageFailed, setImageFailed] = useState(false)

  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)

  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24 })
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24 })

  const rotateY = useTransform(smoothX, [0, 1], [-10, 10])
  const rotateX = useTransform(smoothY, [0, 1], [10, -10])

  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%'])
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%'])
  const sheenBackground = useMotionTemplate`radial-gradient(360px circle at ${sheenX} ${sheenY}, rgba(139, 92, 246, 0.22), rgba(59, 130, 246, 0.1) 35%, transparent 70%)`

  const handleMove = (event) => {
    if (shouldReduceMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
    const y = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1)
    pointerX.set(x)
    pointerY.set(y)
  }

  const handleLeave = () => {
    pointerX.set(0.5)
    pointerY.set(0.5)
  }

  const tiltDisabled = shouldReduceMotion || ambientPaused

  return (
    <div className="relative mx-auto w-full max-w-[390px] [perspective:1200px]">
      {/* Subtle floating chips around card */}
      <div
        className={`pointer-events-none absolute -top-4 -left-4 z-20 hidden items-center gap-2 rounded-2xl border border-[#8B5CF6]/35 bg-[#11111D]/90 px-3.5 py-2 shadow-xl shadow-black/50 backdrop-blur-md sm:flex ${
          !ambientPaused ? 'animate-float-slow' : ''
        }`}
        aria-hidden="true"
      >
        <Code2 className="h-4 w-4 text-[#A78BFA]" />
        <span className="font-mono text-xs text-white">Java · DSA</span>
      </div>

      <div
        className={`pointer-events-none absolute -right-4 -bottom-10 z-20 hidden items-center gap-2 rounded-2xl border border-[#3B82F6]/35 bg-[#11111D]/90 px-3.5 py-2 shadow-xl shadow-black/50 backdrop-blur-md sm:flex ${
          !ambientPaused ? 'animate-float-delayed' : ''
        }`}
        aria-hidden="true"
      >
        <Cpu className="h-4 w-4 text-[#60A5FA]" />
        <span className="font-mono text-xs text-white">Backend &amp; AI</span>
      </div>

      {/* Interactive 3D Tilt Card */}
      <motion.div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={
          tiltDisabled
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#161627]/95 via-[#11111D]/95 to-[#0D0D18]/98 p-6 shadow-2xl shadow-black/70"
      >
        {/* Dynamic hover specular sheen */}
        <motion.div
          style={tiltDisabled ? undefined : { background: sheenBackground }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />

        {/* Subtle inner top hairline */}
        <div
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/70 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col gap-5">
          {/* Card top bar */}
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#A1A1B5]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              profile.card
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C4B5FD]">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              {personalInfo.institution}
            </span>
          </div>

          {/* Profile Image */}
          <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B15]">
            {personalInfo.profileImageUrl && !imageFailed ? (
              <img
                src={personalInfo.profileImageUrl}
                alt={personalInfo.profileImageAlt}
                className="w-full h-full object-cover object-top brightness-95 contrast-105"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                {/* Ambient mesh inside portrait slot */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(139,92,246,0.28),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(59,130,246,0.24),transparent_52%)]"
                  aria-hidden="true"
                />
                <div
                  className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60"
                  aria-hidden="true"
                />

                {/* Minimal avatar silhouette / monogram ring */}
                <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-[#8B5CF6]/40 bg-[#11111D]/85 shadow-xl shadow-[#8B5CF6]/15">
                  <div
                    className="absolute inset-1.5 rounded-full border border-dashed border-[#3B82F6]/35"
                    aria-hidden="true"
                  />
                  <User
                    className="h-10 w-10 text-[#C4B5FD]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <p className="relative font-display text-lg font-semibold text-white">
                  {personalInfo.name}
                </p>
                <p className="relative mt-1 font-mono text-[11px] tracking-wide text-[#A1A1B5]">
                  Profile Image Placeholder
                </p>
                <p className="relative mt-2 max-w-[210px] text-xs leading-relaxed text-[#A1A1B5]/80">
                  Add your photo path in{' '}
                  <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
                    portfolioData.js
                  </code>
                </p>
              </div>
            )}
          </div>

          {/* Identity Footer */}
          <div className="flex items-end justify-between gap-3 pt-1">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-white">
                {personalInfo.name}
              </h2>
              <p className="text-sm text-[#A1A1B5]">{personalInfo.role}</p>
            </div>
            <div className="flex shrink-0 flex-nowrap justify-end gap-1">
              {['Java', 'DSA', 'Backend', 'AI'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] whitespace-nowrap text-[#D4D4E4]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function Hero({ ambientPaused, onPlaceholderAction }) {
  const [interestIndex, setInterestIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion || ambientPaused) return
    const timer = window.setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % heroInterests.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [shouldReduceMotion, ambientPaused])

  const handleSocialClick = (platform) => (event) => {
    const config = personalInfo.social[platform]
    if (!config.url) {
      event.preventDefault()
      onPlaceholderAction(
        `${config.label} placeholder: add your profile URL in src/data/portfolioData.js under personalInfo.social.${platform}.url.`
      )
    }
  }

  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Background lighting, grid, and subtle floating particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_40%,transparent_100%)]" />

        <div
          className={`absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-[#8B5CF6]/18 blur-[120px] ${
            !ambientPaused ? 'animate-aurora-a' : ''
          }`}
        />
        <div
          className={`absolute top-1/3 -right-24 h-[460px] w-[460px] rounded-full bg-[#3B82F6]/16 blur-[120px] ${
            !ambientPaused ? 'animate-aurora-b' : ''
          }`}
        />
        <div className="absolute -bottom-24 left-12 h-[320px] w-[320px] rounded-full bg-[#8B5CF6]/10 blur-[100px]" />

        {PARTICLES.map((particle) => (
          <span
            key={particle.id}
            style={{
              top: particle.top,
              left: particle.left,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              animationDelay: particle.delay,
            }}
            className={`absolute rounded-full opacity-40 blur-[0.5px] ${
              !ambientPaused ? 'animate-particle' : ''
            }`}
          />
        ))}
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography & Actions */}
          <div className="flex flex-col items-start lg:col-span-7">
            {/* Status Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#11111D]/85 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                {!ambientPaused && !shouldReduceMotion ? (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                ) : null}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-[#D4D4E4] sm:text-[13px]">
                {personalInfo.availabilityText}
              </span>
            </motion.div>

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 inline-flex items-center gap-2 font-mono text-sm font-medium text-[#C4B5FD] sm:text-base"
            >
              <Sparkles className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span>{personalInfo.intro}</span>
              <span className="text-[#A1A1B5]">·</span>
              <span className="text-[#A1A1B5]">
                {personalInfo.role}, {personalInfo.institution}
              </span>
            </motion.p>

            {/* Primary Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl leading-[1.06] font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-[4rem]"
            >
              <span className="text-white">{personalInfo.headlineTop}</span>
              <br />
              <span className="text-gradient-vivid">Building Intelligent </span>
              <span className="text-gradient-accent">Systems.</span>
            </motion.h1>

            {/* Animated Interests Ticker */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex min-h-[2rem] flex-wrap items-center gap-2.5 text-sm sm:text-base"
            >
              <span className="font-mono text-xs tracking-wider text-[#A1A1B5] uppercase">
                Focused on
              </span>
              <div className="relative inline-flex min-h-[1.9rem] items-center overflow-hidden rounded-lg border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-3 py-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={heroInterests[interestIndex]}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono text-xs font-medium text-[#E4DFFF] sm:text-sm"
                  >
                    {heroInterests[interestIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Short Developer Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1B5] sm:text-lg"
            >
              {personalInfo.bioShort}
            </motion.p>

            {/* CTA Buttons & Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#8B5CF6]/35"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-[#11111D]/85 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/50 hover:bg-[#171728]"
              >
                <span>Contact Me</span>
                <ArrowDownRight
                  className="h-4 w-4 text-[#A78BFA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="ml-0 flex items-center gap-2 sm:ml-1">
                <a
                  href={personalInfo.social.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSocialClick('github')}
                  aria-label="GitHub profile"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#11111D]/85 text-[#A1A1B5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/50 hover:text-white"
                >
                  <FaGithub className="h-5 w-5" aria-hidden="true" />
                </a>

                <a
                  href={personalInfo.social.leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSocialClick('leetcode')}
                  aria-label="LeetCode profile"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#11111D]/85 text-[#A1A1B5] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/50 hover:text-amber-300"
                >
                  <SiLeetcode className="h-5 w-5" aria-hidden="true" />
                </a>

                <a
                  href={personalInfo.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSocialClick('linkedin')}
                  aria-label="LinkedIn profile"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#11111D]/85 text-[#A1A1B5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/50 hover:text-white"
                >
                  <FaLinkedinIn className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Quick Focus Anchor Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.48 }}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/8 pt-6 font-mono text-xs text-[#A1A1B5]"
            >
              <span className="text-[#6E6E85]">PRIMARY IDENTITY</span>
              {['Java & DSA', 'Backend Engineering', 'AI-Powered Applications'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2 text-[#D4D4E4]">
                  <span
                    className="h-1 w-1 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
                    aria-hidden="true"
                  />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Tilt Card */}
          <div className="lg:col-span-5">
            <ProfileTiltCard ambientPaused={ambientPaused} />
          </div>
        </div>
      </div>
    </section>
  )
}
