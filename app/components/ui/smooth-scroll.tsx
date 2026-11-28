'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'
import 'lenis/dist/lenis.css'

/**
 * Eases wheel and in-page link scrolling with Lenis. It drives the native scroll position, so the
 * scroll-linked effects need no changes. Touch scrolling stays native, and reduced motion opts out.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, anchors: true, stopInertiaOnNavigate: true })
    return () => lenis.destroy()
  }, [])

  return null
}
