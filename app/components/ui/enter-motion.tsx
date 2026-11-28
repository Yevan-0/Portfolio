'use client'

import { usePathname } from 'next/navigation'
import { useCallback, useLayoutEffect } from 'react'
import { isLite } from './lite'
import { useScrollEffect } from './use-scroll-effect'

/**
 * Plays an entrance on every `[data-enter]` element as it comes into view (styles in globals.css),
 * and lets `[data-drift]` titles rise faster than the page. Without script, or under reduced
 * motion, nothing is ever hidden.
 */
export default function EnterMotion() {
  const pathname = usePathname()

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const nodes = document.querySelectorAll<HTMLElement>('[data-enter]')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          observer.unobserve(entry.target)
          ;(entry.target as HTMLElement).dataset.state = 'in'
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    nodes.forEach((node) => {
      node.dataset.state = 'out'
      observer.observe(node)
    })
    return () => {
      observer.disconnect()
      nodes.forEach((node) => delete node.dataset.state)
    }
  }, [pathname])

  useScrollEffect(
    useCallback(() => {
      if (isLite()) return
      document.querySelectorAll<HTMLElement>('[data-drift]').forEach((title) => {
        const section = title.closest('section')
        if (!section) return
        const away = Math.min(1, Math.max(0, section.getBoundingClientRect().top / window.innerHeight))
        title.style.translate = `0 ${away * 4}rem`
      })
    }, []),
  )

  return null
}
