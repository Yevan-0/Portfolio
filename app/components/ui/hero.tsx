import Link from 'next/link'
import { profile, site } from '@/lib/content'
import Backdrop from './backdrop'
import ConstructionLines from './construction-lines'
import Dust from './dust'
import HeroStage from './hero-stage'
import SiteLoader from './site-loader'
import PixelPortrait from './pixel-portrait'

// Each layer moves by its own amount of pointer (--mx, --my) and scroll (--p), which reads as depth.
const depth = (x: number, y: number, zoom: number): React.CSSProperties => ({
  transform: `translate3d(calc(var(--mx, 0) * ${x}px), calc(var(--my, 0) * ${y}px), 0) scale(calc(1 + var(--p, 0) * ${zoom}))`,
})

// The words leave the frame early in the scroll, before the portrait breaks apart.
const leaving = (lift: number): React.CSSProperties => ({
  opacity: 'calc(1 - var(--p, 0) * 2.4)',
  transform: `translate3d(calc(var(--mx, 0) * -10px), calc(var(--p, 0) * ${lift}px), 0)`,
})

const delay = (seconds: number): React.CSSProperties => ({ animationDelay: `${seconds}s` })

// Seconds into the loading sequence at which the name starts to assemble.
const NAME_AT = 4

/** Wraps each letter so a word can assemble one character at a time. */
function letters(word: string, from: number) {
  return Array.from(word, (letter, i) => (
    <span key={i} className="hero-letter" style={delay(from + i * 0.045)}>
      {letter}
    </span>
  ))
}

export default function Hero() {
  const fullName = `${profile.firstName} ${profile.lastName}`
  // Character counts let the name span the screen width whatever the JSON says.
  const nameSizes = {
    '--full': fullName.length,
    '--first': profile.firstName.length,
    '--last': profile.lastName.length,
  } as React.CSSProperties

  return (
    <>
      <SiteLoader />
      <HeroStage>
        <div className="hero-fade absolute inset-0 -z-[11]" style={{ ...depth(-8, -6, 0.3), ...delay(2.2) }}>
          <Backdrop />
        </div>
        <div className="absolute inset-0 -z-10" style={depth(-14, -10, 0.9)}>
          <ConstructionLines />
        </div>
        <div className="hero-fade absolute inset-0 -z-[6]" style={{ ...depth(-28, -20, 0.5), ...delay(2.4) }}>
          <Dust />
        </div>

        <PixelPortrait
          {...profile.portrait}
          style={depth(18, 10, 0.35)}
          className="hero-portrait absolute top-0 left-1/2 md:top-auto md:bottom-[10%] -z-[5] w-[min(108vw,calc((100svh-5rem)*0.64))] -translate-x-1/2"
        />
        <div aria-hidden="true" style={delay(3.8)} className="hero-fade absolute inset-x-0 bottom-0 -z-[4] h-3/5 md:h-2/5 bg-gradient-to-t from-ink via-ink/75 to-transparent" />

        <div className="focus-within:!opacity-100" style={leaving(-90)}>
          <div className="hero-rise hero-intro flex flex-col items-start gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-7" style={delay(5.4)}>
            <div className="max-w-sm">
              <p className="font-mono text-xs tracking-widest text-muted uppercase">
                {profile.role} · {profile.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed sm:text-base">{profile.intro}</p>
            </div>
            <Link
              href="/#about"
              className="flex items-center gap-4 rounded-full border border-paper/30 py-1.5 pr-1.5 pl-5 text-sm transition-colors hover:border-paper"
            >
              {site.hero.explore}
              <span aria-hidden="true" className="grid size-8 place-items-center rounded-full border border-paper/30">
                ↓
              </span>
            </Link>
          </div>
        </div>

        <div className="@container px-5 pt-3 pb-4 sm:px-7" style={{ ...nameSizes, ...leaving(60) }}>
          <h1 className="font-serif leading-[0.9] italic md:whitespace-nowrap md:text-[calc(100cqw/var(--full)/0.425)]">
            <span className="sr-only">{fullName}</span>
            <span aria-hidden="true">
              <span className="block text-[calc(100cqw/var(--first)/0.44*0.65)] md:inline md:text-[length:inherit]">
                {letters(profile.firstName, NAME_AT)}
              </span>{' '}
              <span className="block text-[calc(100cqw/var(--last)/0.43)] md:inline md:text-[length:inherit]">
                {letters(profile.lastName, NAME_AT + profile.firstName.length * 0.045)}
              </span>
            </span>
          </h1>
        </div>
      </HeroStage>
    </>
  )
}
