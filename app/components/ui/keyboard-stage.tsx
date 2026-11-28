'use client'

import { useEffect, useRef, useState } from 'react'
import { isLite } from './lite'
import TornEdge from './torn-edge'

type Props = { label: string; title: string; parts: string[]; words: string[] }

/**
 * A dark scene that pins while a 3D mechanical keyboard comes apart with the scroll, after which
 * its keys spell each of `words` in turn. Reduced motion shows it assembled and unpinned; without WebGL the scene is left out.
 */
export default function KeyboardStage({ label, title, parts, words }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const titleRef = useRef<HTMLParagraphElement>(null)
  // A string, so the effect is not restarted by a new array with the same titles.
  const joined = words.join('\n')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    const canvas = canvasRef.current
    if (!track || !canvas) return
    const titles = joined.split('\n')
    const share = (value: number) => Math.min(1, Math.max(0, value))
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Phones redraw only when scrolled: no idle bobbing.
    const lite = isLite()
    const tilt = { x: 0, y: 0 }
    const aim = { x: 0, y: 0 }
    let model: ReturnType<typeof import('./keyboard-model').createKeyboard> | undefined
    let request = 0
    let loading = false
    let visible = false
    let gone = false

    const draw = (time: number) => {
      request = 0
      if (!model) return
      const range = track.offsetHeight - window.innerHeight
      const progress = !still && range > 0 ? Math.min(1, Math.max(0, -track.getBoundingClientRect().top / range)) : 0
      const broken = share((progress - 0.04) / 0.22)
      const gather = share((progress - 0.28) / 0.09)
      const at = share((progress - 0.4) / 0.56) * (titles.length - 1)
      tilt.x += (aim.x - tilt.x) * 0.06
      tilt.y += (aim.y - tilt.y) * 0.06
      model.render(broken, tilt, still || lite ? 0 : time, gather * gather * (3 - 2 * gather), at)
      // The scene's own captions leave as the keys start to spell.
      for (const caption of [titleRef.current, listRef.current]) if (caption) caption.style.opacity = String(1 - gather)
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
        import('./keyboard-model')
          .then(async ({ createKeyboard }) => {
            if (gone) return
            const next = createKeyboard(canvas, titles)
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
  }, [joined])

  if (failed) return null

  return (
    <div className="keyboard-scene">
      <div className="relative z-[2] h-0">
        <TornEdge side="bottom" seed={21} />
      </div>
      <div ref={trackRef} className="keyboard-track" style={{ '--words': words.length } as React.CSSProperties}>
        <div className="keyboard-pin chapter-dark relative overflow-hidden bg-ink text-paper">
          <div aria-hidden="true" className="hero-nebula absolute inset-0" />
          <canvas ref={canvasRef} role="img" aria-label={`${label}: ${words.join(', ')}`} className="keyboard-canvas absolute inset-x-0 top-36 h-[calc(100%-13rem)] w-full" />
          <p ref={titleRef} className="keyboard-title drop-cap pointer-events-none absolute inset-x-5 top-24 text-center font-serif text-4xl sm:text-6xl">{title}</p>
          <ul ref={listRef} className="keyboard-parts pointer-events-none absolute inset-x-5 bottom-10 flex flex-wrap justify-center gap-x-5 gap-y-1 font-mono text-xs tracking-widest uppercase">
            {parts.map((part) => (
              <li key={part} className="transition-opacity duration-500">
                {part}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative z-[2] h-0">
        <TornEdge side="top" seed={34} />
      </div>
    </div>
  )
}
