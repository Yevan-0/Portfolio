'use client'

import { useCallback, useRef } from 'react'
import { useScrollEffect } from './use-scroll-effect'

/** Draws a line down the timeline as you scroll and lights each `[data-entry]` it reaches. */
export default function TimelineTrack({ total, children }: { total: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)

  useScrollEffect(
    useCallback(() => {
      const node = ref.current
      if (!node) return
      const mark = window.innerHeight * 0.65
      const box = node.getBoundingClientRect()
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${Math.min(1, Math.max(0, (mark - box.top) / box.height))})`
      let reached = 0
      node.querySelectorAll<HTMLElement>('[data-entry]').forEach((entry) => {
        const on = entry.getBoundingClientRect().top < mark
        entry.style.opacity = on ? '1' : '0.25'
        if (on) reached++
      })
      if (countRef.current) countRef.current.textContent = String(reached).padStart(2, '0')
    }, []),
  )

  return (
    <div ref={ref} className="relative pl-6 sm:pl-10">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-rule" />
      <span ref={fillRef} aria-hidden="true" className="absolute inset-y-0 left-0 w-px origin-top bg-paper" />
      <p aria-hidden="true" className="sticky top-24 float-right hidden md:block font-serif text-4xl italic">
        <span ref={countRef}>{String(total).padStart(2, '0')}</span>
        <span className="text-muted"> / {String(total).padStart(2, '0')}</span>
      </p>
      {children}
    </div>
  )
}
