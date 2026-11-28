'use client'

import { useCallback, useEffect, useRef } from 'react'
import { useScrollEffect } from './use-scroll-effect'

const INTERACTIVE = 'a, button, [role="button"], summary'

/** A scroll progress line, and a sparkle cursor for mouse users. Both are decorative. */
export default function PointerChrome() {
  const barRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useScrollEffect(
    useCallback(() => {
      const range = document.documentElement.scrollHeight - window.innerHeight
      if (barRef.current) barRef.current.style.transform = `scaleX(${range > 0 ? window.scrollY / range : 0})`
    }, []),
  )

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    const fine = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!dot || !ring || !fine.matches) return

    const root = document.documentElement
    const target = { x: 0, y: 0 }
    const trail = { x: 0, y: 0 }
    let request = 0

    const follow = () => {
      trail.x += (target.x - trail.x) * 0.18
      trail.y += (target.y - trail.y) * 0.18
      ring.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`
      request = Math.abs(target.x - trail.x) + Math.abs(target.y - trail.y) > 0.1 ? requestAnimationFrame(follow) : 0
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      target.x = event.clientX
      target.y = event.clientY
      // The system cursor is only hidden once there is a replacement on screen.
      if (!root.classList.contains('custom-cursor')) {
        trail.x = target.x
        trail.y = target.y
        root.classList.add('custom-cursor')
      }
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`
      dot.dataset.active = String(Boolean((event.target as Element).closest?.(INTERACTIVE)))
      request ||= requestAnimationFrame(follow)
    }
    const leave = () => root.classList.remove('custom-cursor')

    window.addEventListener('pointermove', move, { passive: true })
    root.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(request)
      leave()
      window.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div ref={barRef} data-progress className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left scale-x-0 bg-paper motion-reduce:hidden" />
      <div ref={dotRef} className="cursor-dot">
        <span />
      </div>
      <div ref={ringRef} className="cursor-ring">
        <span />
      </div>
    </div>
  )
}
