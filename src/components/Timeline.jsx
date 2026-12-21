import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  BrainCircuit,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  Server,
} from 'lucide-react'
import { journeySteps } from '../data/portfolioData'
import { SectionHeader } from './SectionHeader'

const STEP_ICONS = [Code2, GitBranch, Cpu, Layers, Server, BrainCircuit]

export function Timeline() {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  })

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="journey" tabIndex={-1} className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Learning Journey"
          title="How the path unfolds."
          description="Key stages in my developer growth — organized by focus rather than arbitrary dates."
        />

        <div ref={containerRef} className="relative mx-auto max-w-4xl">
          {/* Background track spine */}
          <div
            className="pointer-events-none absolute top-3 bottom-3 left-5 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {/* Scroll-linked glowing progress spine */}
          <motion.div
            style={
              shouldReduceMotion
                ? { scaleY: 1, originY: 0 }
                : { scaleY: spineScaleY, originY: 0 }
            }
            className="pointer-events-none absolute top-3 bottom-3 left-5 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-[#8B5CF6] via-[#3B82F6] to-[#8B5CF6] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-8 sm:space-y-10">
            {journeySteps.map((step, index) => {
              const Icon = STEP_ICONS[index % STEP_ICONS.length]
              const isLeft = index % 2 === 0
              const isPurple = step.accent === 'purple'

              return (
                <motion.li
                  key={step.stage}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
                >
                  {/* Node marker */}
                  <div
                    className={`absolute top-6 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-2xl border bg-[#0D0D18] shadow-lg md:left-1/2 ${
                      isPurple
                        ? 'border-[#8B5CF6]/55 text-[#C4B5FD] shadow-[#8B5CF6]/20'
                        : 'border-[#3B82F6]/55 text-[#60A5FA] shadow-[#3B82F6]/20'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Card wrapper positioned alternating on desktop */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-8'
                        : 'md:col-start-2 md:pl-8'
                    }`}
                  >
                    <div className="bento-card rounded-3xl p-6">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                            isPurple
                              ? 'border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#C4B5FD]'
                              : 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#93C5FD]'
                          }`}
                        >
                          {step.stage}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1B5]">
                        {step.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {step.focus.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-white/8 bg-[#0B0B15] px-2.5 py-1 font-mono text-[11px] text-[#D4D4E4]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
