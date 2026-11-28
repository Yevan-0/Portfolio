'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { heroProgress } from './hero-progress'
import { isLite } from './lite'

const CELL = 5 // CSS pixels between particles in the finished picture
// Opening: SiteLoader shows the box of pixels while the page loads. Its pixels then disperse and
// build the picture. Times are counted from when the box appeared, so playback starts at BURST.
const BOX = 900 // ms to draw the box
const BURST = 2000 // when the pixels leave the box
const DISPERSE = 1100 // ms for one pixel to fly out
const FLOAT = 3800 // when the first pixel heads home
const GATHER = 1800 // ms for one particle to travel home
const STAGGER = 900 // ms spread between departures
const TOTAL = FLOAT + STAGGER + GATHER
const HOLD = 900 // shortest time the loader shows, enough to draw the box
const PATIENCE = 6000 // longest wait for the rest of the page once the photo has arrived
const SCATTER = 900 // ms to break apart on hover, and to re-form afterwards

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
const clamp = (t: number) => Math.min(1, Math.max(0, t))
const between = (min: number, max: number) => min + Math.random() * (max - min)

type Particle = {
  // Place in the finished picture, as a fraction of its width and height.
  homeX: number
  homeY: number
  // Place inside the loading box, as a fraction of its width and height.
  boxX: number
  boxY: number
  // Where it floats, as a fraction of the section, and how it wanders there.
  startX: number
  startY: number
  driftX: number
  driftY: number
  speedX: number
  speedY: number
  phase: number
  delay: number
  r: number
  g: number
  b: number
}

/** Renders into a positioned section: the particle canvas fills it, `className` places the photo. */
export default function PixelPortrait({
  src,
  alt,
  className,
  style,
}: {
  src: string
  alt: string
  className: string
  style?: React.CSSProperties
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [done, setDone] = useState(false)
  // Set after the first hover or scroll, so later swaps are quicker than the opening reveal.
  const [replaying, setReplaying] = useState(false)

  useEffect(() => {
    const frame = frameRef.current
    const image = imageRef.current
    const canvas = canvasRef.current
    if (!frame || !image || !canvas) return
    let request = 0
    let stopListening = () => {}
    let wait = 0
    let cancelled = false
    const mounted = performance.now()
    const hideLoader = () => document.querySelector('[data-loader]')?.setAttribute('data-done', '')
    // Shows the sharp photograph without the opening.
    const settle = () => {
      hideLoader()
      setDone(true)
    }

    const start = () => {
      const context = canvas.getContext('2d')
      const sample = document.createElement('canvas')
      const sampleContext = sample.getContext('2d', { willReadFrequently: true })
      const box = { width: frame.offsetWidth, height: frame.offsetHeight }
      const lite = isLite()
      // Phones draw about a third as many particles.
      const grid = lite ? 9 : CELL
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce || !context || !sampleContext || !box.width || !image.naturalWidth) return settle()

      const cols = Math.ceil(box.width / grid)
      const rows = Math.ceil(box.height / grid)
      sample.width = cols
      sample.height = rows
      // Same centre crop as object-cover, in cell units. The whole image is drawn into a
      // destination box: a source rectangle would be measured in bitmap pixels, which differ
      // from naturalWidth for responsive images and left the particle picture zoomed and cut off.
      const scale = Math.max(box.width / image.naturalWidth, box.height / image.naturalHeight) / grid
      const drawnWidth = image.naturalWidth * scale
      const drawnHeight = image.naturalHeight * scale
      sampleContext.drawImage(
        image,
        (box.width / grid - drawnWidth) / 2,
        (box.height / grid - drawnHeight) / 2,
        drawnWidth,
        drawnHeight,
      )
      const colours = sampleContext.getImageData(0, 0, cols, rows).data

      const particles: Particle[] = []
      for (let i = 0; i < cols * rows; i++) {
        const [r, g, b, a] = colours.slice(i * 4, i * 4 + 4)
        if (a < 90) continue // cut-out background has no particles
        particles.push({
          homeX: ((i % cols) * grid) / box.width,
          homeY: (Math.floor(i / cols) * grid) / box.height,
          boxX: Math.random(),
          boxY: Math.random(),
          startX: Math.random(),
          startY: Math.random(),
          driftX: between(15, 60),
          driftY: between(15, 60),
          speedX: between(0.4, 1.6),
          speedY: between(0.4, 1.6),
          phase: between(0, Math.PI * 2),
          delay: between(0, STAGGER),
          r,
          g,
          b,
        })
      }

      // CSS keeps the canvas the same size as the Hero. Only its drawing buffer is set here,
      // and both boxes are re-read every frame so particles always land on the photograph.
      const ratio = lite ? 1 : Math.min(window.devicePixelRatio || 1, 2)
      const measure = () => {
        const picture = frame.getBoundingClientRect()
        const stage = canvas.getBoundingClientRect()
        const width = Math.round(stage.width * ratio)
        const height = Math.round(stage.height * ratio)
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width
          canvas.height = height
        }
        context.setTransform(ratio, 0, 0, ratio, 0, 0)
        return { x: picture.left - stage.left, y: picture.top - stage.top, picture, stage }
      }

      // The loading box sits in the middle of the Hero.
      const loadingBox = (stage: DOMRect) => {
        const height = Math.min(stage.height * 0.52, stage.width)
        const width = height * 0.73
        return { left: (stage.width - width) / 2, top: (stage.height - height) / 2, width, height }
      }

      // Draws one frame. `travelOf` is how far home a particle is: 0 floating, 1 in the picture.
      // `burstOf` is how far it has left the loading box: 0 inside, 1 floating.
      const paint = (
        seconds: number,
        alpha: number,
        travelOf: (particle: Particle) => number,
        burstOf: (particle: Particle) => number = () => 1,
      ) => {
        const { x: offsetX, y: offsetY, picture, stage } = measure()
        const cell = (grid * picture.width) / box.width
        context.clearRect(0, 0, stage.width, stage.height)
        context.globalAlpha = alpha
        const packed = loadingBox(stage)

        for (const particle of particles) {
          const travel = travelOf(particle)
          const burst = burstOf(particle)
          const awayX = particle.startX * stage.width + particle.driftX * Math.sin(seconds * particle.speedX + particle.phase)
          const awayY = particle.startY * stage.height + particle.driftY * Math.cos(seconds * particle.speedY + particle.phase)
          const heldX = packed.left + particle.boxX * packed.width
          const heldY = packed.top + particle.boxY * packed.height
          const floatX = heldX + (awayX - heldX) * burst
          const floatY = heldY + (awayY - heldY) * burst
          const x = floatX + (offsetX + particle.homeX * picture.width - floatX) * travel
          const y = floatY + (offsetY + particle.homeY * picture.height - floatY) * travel
          const size = 2.5 + (cell - 2.5) * travel
          // Dark pixels are lifted while floating so they show against black.
          const lift = 0.45 * (1 - travel)
          const r = particle.r + (244 - particle.r) * lift
          const g = particle.g + (241 - particle.g) * lift
          const b = particle.b + (234 - particle.b) * lift
          context.fillStyle = `rgb(${r | 0} ${g | 0} ${b | 0})`
          context.fillRect(x, y, size, size)
        }
      }

      // After the reveal, the pixels break apart again when a mouse is over the person,
      // or as the visitor scrolls through the pinned Hero.
      const listen = () => {
        const section = canvas.parentElement
        const track = section?.parentElement
        if (!section || !track) return
        let over = false
        let hover = 0 // 0 formed, 1 fully floating
        let last: number | undefined
        let running = false
        let apart = false
        const scrolled = () => clamp((heroProgress(track, section) - 0.15) / 0.45)

        const step = (now: number) => {
          const elapsed = now - (last ?? now)
          last = now
          hover = clamp(hover + (over ? elapsed : -elapsed) / SCATTER)
          const spread = Math.max(hover, scrolled())
          const travel = 1 - ease(spread)
          paint(now / 1000, 1, () => travel)
          apart = spread > 0
          setDone(!apart)
          const visible = track.getBoundingClientRect().bottom > 0
          running = visible && (over || spread > 0)
          if (running) request = requestAnimationFrame(step)
        }

        const wake = () => {
          if (running || (!apart && !over && scrolled() === 0)) return
          running = true
          last = undefined
          setReplaying(true)
          request = requestAnimationFrame(step)
        }

        const move = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return
          const picture = frame.getBoundingClientRect()
          const col = Math.floor((((event.clientX - picture.left) / picture.width) * box.width) / grid)
          const row = Math.floor((((event.clientY - picture.top) / picture.height) * box.height) / grid)
          // Only the person counts, not the empty cut-out area around them.
          over = col >= 0 && col < cols && row >= 0 && row < rows && colours[(row * cols + col) * 4 + 3] >= 90
          wake()
        }
        const leave = () => {
          over = false
        }

        section.addEventListener('pointermove', move)
        section.addEventListener('pointerleave', leave)
        window.addEventListener('scroll', wake, { passive: true })
        stopListening = () => {
          section.removeEventListener('pointermove', move)
          section.removeEventListener('pointerleave', leave)
          window.removeEventListener('scroll', wake)
        }
        wake()
      }

      // The outline traces itself, then fades as the pixels leave.
      const outline = (time: number) => {
        const alpha = 1 - clamp((time - BURST) / 600)
        if (alpha === 0) return
        const { left, top, width, height } = loadingBox(canvas.getBoundingClientRect())
        const length = 2 * (width + height)
        context.globalAlpha = alpha
        context.strokeStyle = 'rgb(244 241 234 / 0.7)'
        context.lineWidth = 1.5
        context.setLineDash([length, length])
        context.lineDashOffset = length * (1 - ease(clamp(time / BOX)))
        context.strokeRect(left - 6, top - 6, width + 12, height + 12)
        context.setLineDash([])
      }

      let began: number | undefined

      const reveal = (now: number) => {
        began ??= now
        const time = BURST + (now - began) * (lite ? 2 : 1)
        paint(
          time / 1000,
          clamp((time - BOX / 3) / 600),
          (particle) => ease(clamp((time - FLOAT - particle.delay) / GATHER)),
          (particle) => ease(clamp((time - BURST - particle.delay / 3) / DISPERSE)),
        )
        outline(time)

        if (time < TOTAL) request = requestAnimationFrame(reveal)
        else {
          setDone(true) // cross-fade to the sharp photograph
          if (!lite) listen()
        }
      }
      // The first frame matches the loader, so the swap is not seen.
      reveal(performance.now())
      hideLoader()
    }

    const fail = () => settle()
    // Runs `start` once the whole page has loaded, but not before the box has been seen.
    // Phones wait for neither: the rest of the page can take many seconds on a slow network, and
    // the box has already been on screen while the scripts arrived.
    const whenPageReady = () => {
      let begun = false
      const begin = () => {
        if (begun || cancelled) return
        begun = true
        clearTimeout(wait)
        const hold = isLite() ? 0 : Math.max(0, HOLD - (performance.now() - mounted))
        wait = window.setTimeout(() => (request = requestAnimationFrame(start)), hold)
      }
      if (isLite() || document.readyState === 'complete') return begin()
      window.addEventListener('load', begin, { once: true })
      wait = window.setTimeout(begin, PATIENCE)
    }
    const whenLoaded = () => {
      if (image.complete) whenPageReady()
      else {
        image.addEventListener('load', whenPageReady, { once: true })
        image.addEventListener('error', fail, { once: true })
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Opened further down the page: nothing to wait for.
        if (!entry.isIntersecting) return hideLoader()
        observer.disconnect()
        whenLoaded()
      },
      { threshold: 0.25 },
    )
    observer.observe(frame)

    return () => {
      observer.disconnect()
      cancelled = true
      clearTimeout(wait)
      stopListening()
      cancelAnimationFrame(request)
      image.removeEventListener('load', whenPageReady)
      image.removeEventListener('error', fail)
    }
  }, [])

  return (
    <>
      <div className={className}>
        <div ref={frameRef} className="relative aspect-[4/5] w-full" style={style}>
          <noscript>
            <style>{'[data-portrait]{opacity:1!important}'}</style>
          </noscript>
          <Image
            ref={imageRef}
            data-portrait
            src={src}
            alt={alt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 767px) 70vw, 36rem"
            className={`object-cover [mask-image:linear-gradient(to_bottom,black_75%,transparent)] transition-opacity motion-reduce:opacity-100 motion-reduce:transition-none ${replaying ? 'duration-200' : 'duration-1000'} ${done ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-[5] h-full w-full transition-opacity motion-reduce:hidden ${replaying ? 'duration-200' : 'delay-300 duration-700'} ${done ? 'opacity-0' : 'opacity-100'}`}
      />
    </>
  )
}
