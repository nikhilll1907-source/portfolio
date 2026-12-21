import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { BackendAI } from './components/BackendAI'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LeetCodeStats } from './components/LeetCodeStats'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Timeline } from './components/Timeline'
import { ToastNotice } from './components/ToastNotice'

export function App() {
  const [ambientPaused, setAmbientPaused] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const toastTimerRef = useRef(null)

  const handlePlaceholderAction = useCallback((message) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    setToastMessage(message)
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('')
    }, 4500)
  }, [])

  const handleDismissToast = useCallback(() => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    setToastMessage('')
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-[100svh] bg-[#080810] text-white ${
          ambientPaused ? 'ambient-paused' : ''
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar onPlaceholderAction={handlePlaceholderAction} />

        <main id="main-content" className="relative">
          <Hero
            ambientPaused={ambientPaused}
            onPlaceholderAction={handlePlaceholderAction}
          />
          <About />
          <BackendAI />
          <Skills />
          <LeetCodeStats />
          <Projects onPlaceholderAction={handlePlaceholderAction} />
          <Timeline />
          <Contact onPlaceholderAction={handlePlaceholderAction} />
        </main>

        <Footer
          ambientPaused={ambientPaused}
          onToggleAmbient={() => setAmbientPaused((prev) => !prev)}
        />

        <ToastNotice message={toastMessage} onDismiss={handleDismissToast} />
      </div>
    </MotionConfig>
  )
}

export default App
