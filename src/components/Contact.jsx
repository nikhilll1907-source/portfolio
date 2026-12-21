import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { SiLeetcode } from 'react-icons/si'
import { personalInfo } from '../data/portfolioData'
import { BentoCard } from './BentoGrid'

let lastAnnouncedMessage = ''

function legacyCopy(text) {
  const previousFocus = document.activeElement
  const field = Object.assign(document.createElement('textarea'), { value: text })
  field.setAttribute('readonly', '')
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0'
  document.body.append(field)
  field.select()
  try {
    return document.execCommand('copy')
  } finally {
    field.remove()
    previousFocus?.focus?.({ preventScroll: true })
  }
}

export function Contact({ onPlaceholderAction }) {
  const [copyState, setCopyState] = useState('idle') // 'idle' | 'copied' | 'failed'
  const [statusMessage, setStatusMessage] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const reportCopy = (ok) => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    let message = ok ? 'Copied' : 'Copy failed'
    // Ensure VoiceOver re-announces identical consecutive messages
    if (message === lastAnnouncedMessage) {
      message += '\u00A0'
    }
    lastAnnouncedMessage = message

    setCopyState(ok ? 'copied' : 'failed')
    setStatusMessage('')
    window.requestAnimationFrame(() => setStatusMessage(message))

    timerRef.current = window.setTimeout(() => {
      setCopyState('idle')
      setStatusMessage('')
    }, 2200)
  }

  const handleCopyEmail = async () => {
    const email = personalInfo.email
    if (!email) return
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else if (!legacyCopy(email)) {
        throw new Error('Copy failed')
      }
      reportCopy(true)
    } catch {
      if (legacyCopy(email)) {
        reportCopy(true)
      } else {
        reportCopy(false)
      }
    }
  }

  const handleEmailLinkClick = (event) => {
    if (personalInfo.emailIsPlaceholder) {
      event.preventDefault()
      onPlaceholderAction(
        'Email placeholder: replace personalInfo.email and set emailIsPlaceholder: false in src/data/portfolioData.js.'
      )
    }
  }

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
      id="contact"
      tabIndex={-1}
      className="relative overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto min-w-0 max-w-6xl px-4 sm:px-6">
        <BentoCard className="relative min-w-0 overflow-hidden p-8 sm:p-12 lg:p-16">
          {/* Soft ambient backdrop inside closing card */}
          <div
            className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#8B5CF6]/20 blur-[100px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-[#3B82F6]/20 blur-[100px]"
            aria-hidden="true"
          />
          <div
            className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_35%,transparent_100%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-2">
            {/* Headline & Intro */}
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-[#C4B5FD] uppercase">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
                  aria-hidden="true"
                />
                Contact
              </span>

              <h2 className="mt-5 text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Let&apos;s build something{' '}
                <span className="text-gradient-vivid">amazing.</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1B5] sm:text-lg">
                Whether you want to talk software development, collaborate on a learning
                project, or connect with a fellow builder, feel free to reach out.
              </p>

              {/* Email Action Row + Accessible Copy Button */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href={`mailto:${personalInfo.email}`}
                  onClick={handleEmailLinkClick}
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/25 transition-shadow hover:shadow-xl hover:shadow-[#8B5CF6]/35"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </motion.a>

                <span className="relative inline-flex items-center">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[48px] min-w-[24px] w-full items-center justify-center gap-2.5 rounded-2xl border border-white/12 bg-[#0B0B15]/90 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#8B5CF6]/50 hover:bg-[#141425] sm:w-auto"
                    data-copied={copyState === 'copied' ? '' : undefined}
                    data-failed={copyState === 'failed' ? '' : undefined}
                  >
                    {copyState === 'copied' ? (
                      <Check
                        className="h-4 w-4 text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : copyState === 'failed' ? (
                      <AlertCircle
                        className="h-4 w-4 text-rose-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy
                        className="h-4 w-4 text-[#A78BFA]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="font-mono text-xs sm:text-sm">
                      {copyState === 'copied'
                        ? 'Email copied'
                        : copyState === 'failed'
                          ? 'Copy failed'
                          : `Copy ${personalInfo.email}`}
                    </span>
                  </button>

                  {/* Live region sits OUTSIDE the button so screen readers announce updates reliably */}
                  <span
                    role="status"
                    data-visible={statusMessage ? 'true' : 'false'}
                    className="copy-tip absolute -top-9 left-1/2 -translate-x-1/2 rounded-lg border border-white/15 bg-[#171728] px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-white shadow-lg"
                  >
                    {statusMessage}
                  </span>
                </span>
              </div>

              {personalInfo.emailIsPlaceholder ? (
                <p className="mt-3 font-mono text-[11px] text-[#A1A1B5]/80">
                  Placeholder email shown — update{' '}
                  <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[#C4B5FD]">
                    personalInfo.email
                  </code>{' '}
                  in{' '}
                  <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[#C4B5FD]">
                    portfolioData.js
                  </code>
                  .
                </p>
              ) : null}
            </div>

            {/* Social Cards */}
            <div className="flex min-w-0 w-full flex-col gap-3.5">
              {[
                { key: 'github', icon: FaGithub, accent: 'purple' },
                { key: 'leetcode', icon: SiLeetcode, accent: 'amber' },
                { key: 'linkedin', icon: FaLinkedinIn, accent: 'blue' },
              ].map(({ key, icon: Icon, accent }) => {
                const social = personalInfo.social[key]
                return (
                  <a
                    key={key}
                    href={social.url || `#${key}-placeholder`}
                    target={social.url ? '_blank' : undefined}
                    rel={social.url ? 'noopener noreferrer' : undefined}
                    onClick={handleSocialClick(key)}
                    className="group flex w-full min-w-0 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0B0B15]/80 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/45 hover:bg-[#131325]"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <span
                        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                          accent === 'purple'
                            ? 'border-[#8B5CF6]/30 bg-[#8B5CF6]/12 text-[#C4B5FD]'
                            : accent === 'amber'
                              ? 'border-amber-400/30 bg-amber-400/12 text-amber-300'
                              : 'border-[#3B82F6]/30 bg-[#3B82F6]/12 text-[#60A5FA]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-base font-bold text-white">
                            {social.label}
                          </span>
                          {social.isPlaceholder ? (
                            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#A1A1B5]">
                              Placeholder
                            </span>
                          ) : null}
                        </div>
                        <p className="truncate font-mono text-xs text-[#A1A1B5]">
                          {social.handle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 ml-3 text-[#A1A1B5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                )
              })}
            </div>
          </div>
        </BentoCard>
      </div>
    </section>
  )
}
