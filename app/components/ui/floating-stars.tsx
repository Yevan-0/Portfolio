'use client'

import { useEffect, useRef } from 'react'
import { isLite } from './lite'

// Position (% of the screen), size in px and depth. Deeper stars follow the mouse further.
const STARS = [
  [6, 22, 14, 1], [14, 71, 8, 0.5], [24, 38, 6, 0.3], [31, 88, 12, 0.8], [44, 12, 7, 0.4], [52, 64, 5, 0.2],
  [63, 28, 10, 0.7], [71, 82, 7, 0.45], [79, 16, 15, 1], [86, 54, 8, 0.6], [93, 35, 6, 0.35], [95, 90, 11, 0.9],
]

/** A few stars over every page that drift on their own and float away from the mouse. */
export default function FloatingStars() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const field = ref.current
    if (!field || isLite() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let request = 0
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    const step = () => {
      current.x += (target.x - current.x) * 0.05
      current.y += (target.y - current.y) * 0.05
      field.style.setProperty('--sx', current.x.toFixed(4))
      field.style.setProperty('--sy', current.y.toFixed(4))
      request = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.001 ? requestAnimationFrame(step) : 0
    }
    const move = (event: PointerEvent) => {
      target.x = event.clientX / window.innerWidth - 0.5
      target.y = event.clientY / window.innerHeight - 0.5
      request ||= requestAnimationFrame(step)
    }

    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(request)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="floating-stars pointer-events-none fixed inset-0 z-30 mix-blend-difference overflow-hidden">
      {STARS.map(([x, y, size, depth], i) => (
        <span
          key={i}
          data-star
          className="absolute"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            transform: `translate3d(calc(var(--sx, 0) * ${-90 * depth}px), calc(var(--sy, 0) * ${-90 * depth}px), 0)`,
          }}
        >
          <svg
            width={size}
            height={size}
            viewBox="-1 -1 2 2"
            className="hero-twinkle fill-paper"
            style={{ opacity: 0.25 + depth * 0.4, animationDelay: `-${i * 0.7}s` }}
          >
            <path d="M0-1Q0 0 1 0Q0 0 0 1Q0 0-1 0Q0 0 0-1Z" />
          </svg>
        </span>
      ))}
    </div>
  )
}
