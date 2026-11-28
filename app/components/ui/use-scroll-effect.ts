'use client'

import { useEffect } from 'react'

/**
 * Runs `update` once per frame while the page scrolls or resizes. Skipped under reduced motion,
 * so the server-rendered, complete state is what those visitors keep.
 */
export function useScrollEffect(update: () => void) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let request = 0
    const run = () => {
      request = 0
      update()
    }
    const schedule = () => {
      request ||= requestAnimationFrame(run)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(request)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [update])
}
