'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { useMainSite } from './use-main-site'

type Props = {
  labels: { label: string; brand: string; openMenu: string; closeMenu: string }
  columns: {
    currently: { label: string; value: string }
    basedIn: { label: string; value: string; timeZone: string }
    navigation: string
  }
  links: { label: string; section: string }[]
}

const everyHalfMinute = (onChange: () => void) => {
  const timer = setInterval(onChange, 30_000)
  return () => clearInterval(timer)
}

/** Local time where the owner is. Empty on the server, filled in the browser. */
function Clock({ timeZone }: { timeZone: string }) {
  const time = useSyncExternalStore(
    everyHalfMinute,
    () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date()),
    () => '',
  )
  return time ? <time> ({time})</time> : null
}

export default function Header({ labels, columns, links }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const close = () => setOpen(false)
  const segment = useSelectedLayoutSegment()
  const main = useMainSite()
  const [active, setActive] = useState('')
  // Next.js does not scroll when a link points at the page already open, so the logo does it.
  const home = (event: React.MouseEvent) => {
    close()
    if (segment !== null || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    window.history.replaceState(null, '', '/')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  useEffect(() => {
    // The header stays clear over the pinned Hero and turns solid once the Hero scrolls away.
    const onScroll = () => {
      const hero = document.querySelector('[data-hero-track]')
      const overHero = hero && hero.getBoundingClientRect().bottom >= window.innerHeight
      setScrolled(window.scrollY > 8 && !overHero)
      const current = links.findLast(
        (link) => (document.getElementById(link.section)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.4,
      )
      setActive(!overHero && current ? current.section : '')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [segment, links])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? 'bg-ink/90 backdrop-blur' : ''}`}
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-6 px-5 py-4 text-[13px] leading-snug sm:px-7">
        <Link href={`${main}/`} onClick={home} className="font-serif text-3xl leading-none italic">
          {labels.brand}
        </Link>
        <p className="hidden lg:block">
          <span className="block text-muted">{columns.currently.label}</span>
          {columns.currently.value}
        </p>
        <p className="hidden lg:block">
          <span className="block text-muted">{columns.basedIn.label}</span>
          {columns.basedIn.value}
          <Clock timeZone={columns.basedIn.timeZone} />
        </p>
        <button
          type="button"
          className="-m-3 p-3 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? labels.closeMenu : labels.openMenu}
        </button>
        <nav aria-label={labels.label} className={`${open ? 'block' : 'hidden'} w-full pt-4 md:block md:w-auto md:pt-0`}>
          <span aria-hidden="true" className="hidden text-muted md:block">
            {columns.navigation}
          </span>
          <ul id="nav-links" className="flex flex-col md:max-w-md md:flex-row md:flex-wrap md:gap-x-1 md:gap-y-0">
            {links.map((link, i) => (
              <li key={link.section}>
                <Link href={`${main}/#${link.section}`} onClick={close} aria-current={active === link.section ? 'location' : undefined} className="block py-3 underline-offset-4 hover:underline aria-[current]:underline md:inline md:py-0 md:pointer-coarse:inline-block md:pointer-coarse:py-2">
                  {link.label}
                </Link>
                {i < links.length - 1 && <span className="hidden md:inline">,</span>}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
