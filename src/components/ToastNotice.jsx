import { AnimatePresence, motion } from 'framer-motion'
import { Info, X } from 'lucide-react'

export function ToastNotice({ message, onDismiss }) {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        {message ? (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            className="pointer-events-auto glass-panel flex max-w-md items-start gap-3 rounded-2xl border border-[#8B5CF6]/40 px-4 py-3 text-sm text-white shadow-2xl shadow-black/60"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]"
              aria-hidden="true"
            />
            <span className="leading-snug text-[#E4E4F0]">{message}</span>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="ml-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[#A1A1B5] transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
