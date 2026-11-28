'use client'

import { useCallback, useRef } from 'react'
import { useScrollEffect } from './use-scroll-effect'

/** A statement whose words light up one by one as it scrolls into view. */
export default function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)

  useScrollEffect(
    useCallback(() => {
      const paragraph = ref.current
      if (!paragraph) return
      const box = paragraph.getBoundingClientRect()
      const viewport = window.innerHeight
      // From the top edge entering low in the screen to the bottom edge reaching its middle.
      const progress = (viewport * 0.9 - box.top) / (viewport * 0.35 + box.height)
      const words = paragraph.querySelectorAll<HTMLElement>('span')
      words.forEach((word, i) => {
        word.style.opacity = i < progress * words.length ? '1' : '0.18'
      })
    }, []),
  )

  return (
    <p ref={ref} className="font-serif text-3xl leading-snug sm:text-5xl sm:leading-tight">
      {text.split(' ').map((word, i) => (
        <span key={i} className="transition-opacity duration-300">
          {word}{' '}
        </span>
      ))}
    </p>
  )
}
