import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Menu, X } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolioData'
import { useScrollSpy } from '../hooks/useScrollSpy'

const sectionIds = navLinks.map((link) => link.id)

export function Navbar({ onPlaceholderAction }) {
  const activeId = useScrollSpy(sectionIds)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleResumeClick = (event) => {
    if (!personalInfo.resumeUrl) {
      event.preventDefault()
      onPlaceholderAction(
        'Resume placeholder: place your PDF at public/resume.pdf and set personalInfo.resumeUrl in src/data/portfolioData.js.'
      )
    }
    setMobileOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div
          className={`glass-panel flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'bg-[#0C0C16]/85 shadow-xl shadow-black/50 border-white/12'
              : 'bg-[#0D0D18]/65 border-white/8'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-2 transition-colors"
            aria-label={`${personalInfo.name} — Back to top`}
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] font-display text-sm font-bold tracking-tight text-white shadow-lg shadow-[#8B5CF6]/25 transition-transform duration-300 group-hover:scale-105">
              {personalInfo.monogram}
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-sm font-semibold tracking-tight text-white sm:text-base">
                {personalInfo.brandLabel}
              </span>
              <span className="font-mono text-[10px] text-[#A1A1B5]">
                {personalInfo.institution}
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="scrollspy-nav hidden items-center gap-1 md:flex"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : 'false'}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-sm font-medium transition-colors duration-200 lg:px-3.5 ${
                    isActive
                      ? 'target-current border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-white'
                      : 'border-transparent text-[#A1A1B5] hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span
                    className={`nav-dot h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] transition-all duration-200 ${
                      isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{link.label}</span>
                </a>
              )
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumeUrl || '#resume-placeholder'}
              target={personalInfo.resumeUrl ? '_blank' : undefined}
              rel={personalInfo.resumeUrl ? 'noopener noreferrer' : undefined}
              onClick={handleResumeClick}
              className="hidden items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:border-[#8B5CF6]/55 hover:bg-[#8B5CF6]/20 sm:inline-flex"
            >
              <FileText className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-[#8B5CF6]/50 hover:bg-white/[0.08] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel mt-2 overflow-hidden rounded-2xl border-white/10 bg-[#0D0D18]/95 p-3 shadow-2xl shadow-black/60 md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = activeId === link.id
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      aria-current={isActive ? 'true' : 'false'}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-white'
                          : 'border border-transparent text-[#A1A1B5] hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive ? (
                        <span
                          className="h-2 w-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
                          aria-hidden="true"
                        />
                      ) : null}
                    </a>
                  )
                })}
              </nav>
              <div className="mt-2 border-t border-white/8 pt-2">
                <a
                  href={personalInfo.resumeUrl || '#resume-placeholder'}
                  target={personalInfo.resumeUrl ? '_blank' : undefined}
                  rel={personalInfo.resumeUrl ? 'noopener noreferrer' : undefined}
                  onClick={handleResumeClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#8B5CF6]/40 bg-gradient-to-r from-[#8B5CF6]/25 to-[#3B82F6]/25 px-4 py-3 text-sm font-medium text-white transition-colors hover:from-[#8B5CF6]/35 hover:to-[#3B82F6]/35"
                >
                  <FileText className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
                  <span>Resume (Placeholder)</span>
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  )
}
