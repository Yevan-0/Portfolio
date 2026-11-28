'use client'

import { useEffect, useRef, useState } from 'react'
import { isLite } from './lite'

type Props = { label: string; title: string; parts: string[] }

/**
 * A scene that pins while a 3D camera comes apart with the scroll and its parts drop towards the
 * gallery below. Reduced motion shows the camera assembled and unpinned; without WebGL the scene
 * is left out.
 */
export default function CameraStage({ label, title, parts }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    const canvas = canvasRef.current
    if (!track || !canvas) return
    const share = (value: number) => Math.min(1, Math.max(0, value))
    const ease = (value: number) => value * value * (3 - 2 * value)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Phones redraw only when scrolled: no idle bobbing.
    const lite = isLite()
    const tilt = { x: 0, y: 0 }
    const aim = { x: 0, y: 0 }
    let model: ReturnType<typeof import('./camera-model').createCamera> | undefined
    let request = 0
    let loading = false
    let visible = false
    let gone = false

    const draw = (time: number) => {
      request = 0
      if (!model) return
      const range = track.offsetHeight - window.innerHeight
      const progress = !still && range > 0 ? share(-track.getBoundingClientRect().top / range) : 0
      const broken = ease(share((progress - 0.08) / 0.52))
      tilt.x += (aim.x - tilt.x) * 0.06
      tilt.y += (aim.y - tilt.y) * 0.06
      const leave = share((progress - 0.76) / 0.24)
      model.render(broken, leave, tilt, still || lite ? 0 : time)
      // The falling parts are gone before any can linger above the labels.
      canvas.style.opacity = String(1 - ease(share(leave / 0.7)))
      Array.from(listRef.current?.children ?? []).forEach((item, i, all) => {
        ;(item as HTMLElement).style.opacity = broken > 0.1 + (i / all.length) * 0.7 ? '1' : '0.15'
      })
      if (visible && !still && !lite) request = requestAnimationFrame(draw)
    }
    const schedule = () => {
      request ||= requestAnimationFrame(draw)
    }

    // three.js is only downloaded once the scene is close.
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (!visible) return
        if (model) return schedule()
        if (loading) return
        loading = true
        import('./camera-model')
          .then(async ({ createCamera }) => {
            if (gone) return
            const next = createCamera(canvas)
            next.resize()
            await next.compile()
            if (gone) return next.dispose()
            model = next
            // The window may have changed size while the shaders compiled.
            model.resize()
            schedule()
          })
          .catch(() => setFailed(true))
      },
      { rootMargin: '50% 0px' },
    )
    observer.observe(track)

    const resize = () => {
      model?.resize()
      schedule()
    }
    const move = (event: PointerEvent) => {
      if (still || event.pointerType !== 'mouse') return
      aim.x = (event.clientX / window.innerWidth) * 2 - 1
      aim.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    const scroll = () => {
      if (lite && visible) schedule()
    }
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      gone = true
      observer.disconnect()
      cancelAnimationFrame(request)
      model?.dispose()
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  if (failed) return null

  return (
    <div className="keyboard-scene">
      <div ref={trackRef} className="keyboard-track" style={{ '--words': 0 } as React.CSSProperties}>
        <div className="keyboard-pin chapter-dark relative overflow-hidden">
          <canvas ref={canvasRef} role="img" aria-label={label} className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent_8%,black_24%,black_78%,transparent_94%)]" />
          <p className="keyboard-title drop-cap pointer-events-none absolute inset-x-5 top-24 text-center font-serif text-4xl sm:text-6xl">{title}</p>
          <ul ref={listRef} className="keyboard-parts pointer-events-none absolute inset-x-5 bottom-10 flex flex-wrap justify-center gap-x-5 gap-y-1 font-mono text-xs tracking-widest uppercase">
            {parts.map((part) => (
              <li key={part} className="transition-opacity duration-500">
                {part}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
