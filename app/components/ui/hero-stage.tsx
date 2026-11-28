'use client'

import { useEffect, useRef } from 'react'
import { paintTear } from './hero-cosmos'
import { heroProgress } from './hero-progress'
import { tearPoints } from './hero-tear'
import { isLite } from './lite'

/**
 * Pins the Hero while the page scrolls past it and publishes two values as CSS variables:
 * `--p` (scroll progress, 0 to 1) and `--mx` / `--my` (pointer position, -0.5 to 0.5).
 * Layers inside read them to move at different depths. Near the end of the scroll a light
 * flashes and rips the Hero open onto the next section. Nothing happens under reduced motion.
 */
export default function HeroStage({ children }: { children: React.ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const skyRef = useRef<HTMLCanvasElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    const flash = flashRef.current
    const sky = skyRef.current
    const context = sky?.getContext('2d')
    if (!track || !stage || !flash || !sky || !context || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lite = isLite()
    let request = 0
    let drawn = -1
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    // The flash peaks as the rip starts. The rip is finished just before the pin releases.
    const rip = (progress: number) => {
      const light = Math.max(0, 1 - Math.abs(progress - 0.62) / (progress < 0.62 ? 0.12 : 0.2))
      flash.style.opacity = String(light ** 1.5)
      flash.style.transform = `scale(${0.2 + Math.max(0, progress - 0.5) * 4})`

      const amount = Math.min(1, Math.max(0, (progress - 0.62) / 0.3))
      const outline = amount > 0 ? tearPoints(amount, stage.clientWidth, stage.clientHeight) : []
      const points = lite ? outline.filter((_, i) => i % 2 === 0) : outline
      const hole = points.map(([x, y]) => `${x}px ${y}px`).join(',')
      stage.style.clipPath = hole
        ? `polygon(evenodd, 0 0, 100% 0, 100% 200%, 0 200%, 0 0, ${hole}, ${points[0][0]}px ${points[0][1]}px, 0 0)`
        : ''
      // Once mostly torn away, the Hero must not block clicks on the section underneath.
      stage.style.pointerEvents = amount > 0.5 ? 'none' : ''
      // What is left of the Hero drains of colour as it tears.
      stage.style.filter = !lite && amount > 0 && amount < 1 ? `grayscale(${Math.min(1, amount * 4) * 0.85}) contrast(1.15)` : ''

      const ratio = lite ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      const width = sky.clientWidth
      const height = sky.clientHeight
      if (sky.width !== Math.round(width * ratio) || sky.height !== Math.round(height * ratio)) {
        sky.width = Math.round(width * ratio)
        sky.height = Math.round(height * ratio)
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      paintTear(context, points, amount, width, height, lite)
    }

    const update = () => {
      request = 0
      current.x += (target.x - current.x) * 0.07
      current.y += (target.y - current.y) * 0.07
      const progress = heroProgress(track, stage)
      const settling = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.001
      // Once scrolled past, every further scroll event lands here with the same progress.
      if (progress === drawn && !settling) return
      drawn = progress
      // The depth layers restyle on every change, which phones cannot afford.
      if (!lite) {
        stage.style.setProperty('--p', progress.toFixed(4))
        stage.style.setProperty('--mx', current.x.toFixed(4))
        stage.style.setProperty('--my', current.y.toFixed(4))
      }
      // Phones have no depth layers to move, so the tear starts with the first swipe.
      const at = lite ? 0.5 + progress * 0.5 : progress
      rip(at)
      const overlay = overlayRef.current
      if (overlay) overlay.style.visibility = at > 0.5 && progress < 1 ? 'visible' : 'hidden'
      stage.style.opacity = progress >= 1 ? '0' : ''
      if (settling) schedule()
    }
    const schedule = () => {
      request ||= requestAnimationFrame(update)
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      target.x = event.clientX / window.innerWidth - 0.5
      target.y = event.clientY / window.innerHeight - 0.5
      schedule()
    }

    const resize = () => {
      drawn = -1
      schedule()
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(request)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    // The track adds the scroll distance of the pinned sequence and lets the next section slide
    // underneath. Short screens, reduced motion and no script get an ordinary Hero (globals.css).
    <div ref={trackRef} data-hero-track className="hero-track pointer-events-none relative z-10">
      <section
        ref={stageRef}
        className="pointer-events-auto hero-stage sticky top-0 isolate flex h-dvh min-h-[min(38rem,100svh)] flex-col justify-end overflow-hidden bg-ink"
      >
        {children}
      </section>

      <div ref={overlayRef} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-20 overflow-hidden motion-reduce:hidden">
        <canvas ref={skyRef} className="absolute inset-0 h-full w-full" />
        <div ref={flashRef} className="hero-flash absolute inset-0 opacity-0" />
      </div>
    </div>
  )
}
