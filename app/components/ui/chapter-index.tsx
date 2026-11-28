'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'
import { useCallback, useState } from 'react'
import { useScrollEffect } from './use-scroll-effect'

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']

/**
 * Numbered chapter list down the left of wide screens, marking the one being read. It repeats the
 * header navigation, so it is hidden from keyboard and screen readers.
 */
export default function ChapterIndex({ links }: { links: { section: string; label: string }[] }) {
  const segment = useSelectedLayoutSegment()
  const [active, setActive] = useState('')

  useScrollEffect(
    useCallback(() => {
      // The list only shows on wide screens.
      if (!window.matchMedia('(min-width: 1280px)').matches) return
      const current = links.findLast(
        (link) => (document.getElementById(link.section)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.5,
      )
      // Step aside for the footer, which sits where the list does.
      const footer = document.querySelector('footer')?.getBoundingClientRect().top ?? Infinity
      setActive(footer < window.innerHeight ? '' : (current?.section ?? ''))
    }, [links]),
  )

  if (segment !== null) return null

  return (
    <ol
      aria-hidden="true"
      data-chapters
      className={`fixed bottom-8 left-5 z-30 hidden w-32 text-xs font-semibold text-white mix-blend-difference transition-opacity duration-500 xl:block ${
        active ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {links.map((link, i) => (
        <li key={link.section}>
          <Link
            href={`/#${link.section}`}
            tabIndex={-1}
            className={`flex items-center gap-2 py-px transition-opacity ${active === link.section ? 'opacity-100' : 'opacity-45 hover:opacity-100'}`}
          >
            {link.label}
            <span className={`h-px flex-1 bg-white transition-transform origin-left duration-500 ${active === link.section ? 'scale-x-100' : 'scale-x-0'}`} />
            <span className="w-6 text-right text-[10px]">{NUMERALS[i]}</span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
