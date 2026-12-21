import { motion } from 'framer-motion'

export function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  const alignClass =
    align === 'center' ? 'mx-auto text-center items-center' : 'items-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 flex max-w-2xl flex-col gap-3 sm:mb-12 ${alignClass}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-[#C4B5FD] uppercase">
        <span
          className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
          aria-hidden="true"
        />
        {eyebrow}
      </span>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-[#A1A1B5] sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}
