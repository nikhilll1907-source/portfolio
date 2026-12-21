import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently visible in the viewport for active nav state.
 * Works alongside CSS `scroll-target-group: auto` (progressive enhancement)
 * and provides full fallback + `aria-current` synchronization across all browsers.
 */
export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home')

  useEffect(() => {
    const supportsNative =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('scroll-target-group: auto')

    const syncFromNative = () => {
      const currentLink = document.querySelector('.scrollspy-nav a:target-current')
      if (currentLink) {
        const href = currentLink.getAttribute('href')
        if (href && href.startsWith('#')) {
          setActiveId(href.slice(1))
        }
      }
    }

    if (supportsNative) {
      syncFromNative()
      document.addEventListener('scrollend', syncFromNative, { passive: true })
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) {
      return () => {
        if (supportsNative) {
          document.removeEventListener('scrollend', syncFromNative)
        }
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-38% 0px -48% 0px',
        threshold: [0, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      if (supportsNative) {
        document.removeEventListener('scrollend', syncFromNative)
      }
    }
  }, [sectionIds])

  return activeId
}
