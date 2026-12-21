import { useCallback } from 'react'
import { motion } from 'framer-motion'

export function BentoGrid({ children, className = '' }) {
  return (
    <div
      className={`grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5 ${className}`}
    >
      {children}
    </div>
  )
}

export function BentoCard({
  children,
  className = '',
  delay = 0,
  as: Component = 'div',
  interactive = true,
  reveal = true,
}) {
  const handlePointerMove = useCallback(
    (event) => {
      if (!interactive) return
      const rect = event.currentTarget.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      event.currentTarget.style.setProperty('--mx', `${x}px`)
      event.currentTarget.style.setProperty('--my', `${y}px`)
    },
    [interactive]
  )

  if (!reveal) {
    const PlainTag = Component
    return (
      <PlainTag
        onPointerMove={handlePointerMove}
        className={`bento-card rounded-3xl p-6 sm:p-7 ${className}`}
      >
        {children}
      </PlainTag>
    )
  }

  const MotionTag = motion[Component] ?? motion.div

  return (
    <MotionTag
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      onPointerMove={handlePointerMove}
      className={`bento-card rounded-3xl p-6 sm:p-7 ${className}`}
    >
      {children}
    </MotionTag>
  )
}
