'use client'

import { useCallback, useRef } from 'react'
import { isLite } from './lite'
import { useScrollEffect } from './use-scroll-effect'

/** Moves each `[data-depth]` child at its own speed; the value is pixels per half screen. */
export default function Parallax({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useScrollEffect(
    useCallback(() => {
      const node = ref.current
      if (!node || isLite()) return
      const box = node.getBoundingClientRect()
      const away = (box.top + box.height / 2 - window.innerHeight / 2) / (window.innerHeight / 2)
      const shift = Math.min(1.5, Math.max(-1.5, away))
      node.querySelectorAll<HTMLElement>('[data-depth]').forEach((layer) => {
        layer.style.translate = `0 ${shift * Number(layer.dataset.depth)}px`
      })
    }, []),
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
