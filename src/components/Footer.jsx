import { ArrowUp, Pause, Play } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolioData'

export function Footer({ ambientPaused, onToggleAmbient }) {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/8 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        {/* Identity & Copyright */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] font-display text-xs font-bold text-white">
              {personalInfo.monogram}
            </span>
            <span className="font-display text-sm font-semibold text-white">
              {personalInfo.name}
            </span>
            <span className="text-xs text-[#6E6E85]">·</span>
            <span className="font-mono text-xs text-[#A1A1B5]">
              {personalInfo.institution}
            </span>
          </div>
          <p className="text-xs text-[#A1A1B5]">
            &copy; {year} {personalInfo.name}. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        {/* Quick Links */}
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-xs font-medium text-[#A1A1B5] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Ambient motion control (WCAG 2.2.2) + Back to top */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleAmbient}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/10 bg-[#11111D]/85 px-3 py-1.5 text-xs font-medium text-[#A1A1B5] transition-colors hover:border-[#8B5CF6]/45 hover:text-white"
          >
            {ambientPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                <span>Play motion</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                <span>Pause motion</span>
              </>
            )}
          </button>

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#11111D]/85 text-[#A1A1B5] transition-colors hover:border-[#3B82F6]/45 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
