import type { Metadata } from 'next'
import Image from 'next/image'
import { lab, profile, site, stack } from '@/lib/content'
import Backdrop from '../components/ui/backdrop'
import CameraStage from '../components/ui/camera-stage'
import ConstructionLines from '../components/ui/construction-lines'
import Dust from '../components/ui/dust'
import HeroStage from '../components/ui/hero-stage'
import HomeLink from '../components/ui/home-link'
import KeyboardStage from '../components/ui/keyboard-stage'
import Parallax from '../components/ui/parallax'
import PortraitDemo from '../components/ui/portrait-demo'
import ScrollWords from '../components/ui/scroll-words'
import Section from '../components/ui/section'
import SplitTitle from '../components/ui/split-title'
import Terminal from '../components/ui/terminal'

export const metadata: Metadata = lab.meta

const intro = 'mb-12 max-w-2xl font-serif text-2xl leading-snug sm:text-3xl'

// How far each parallax card drifts, in pixels.
const DEPTHS = [-90, -45, -15]

export default function Lab() {
  const names = Object.entries(lab.camera.partNames)

  return (
    <>
      {/* Backdrop, construction lines and dust, torn open by the scroll. */}
      <HeroStage>
        <div className="absolute inset-0 -z-[11]">
          <Backdrop />
        </div>
        <div className="absolute inset-0 -z-10">
          <ConstructionLines />
        </div>
        <div className="absolute inset-0 -z-[6]">
          <Dust />
        </div>
        <div className="px-5 pb-10 sm:px-7">
          <h1 data-enter="title" className="text-[clamp(4rem,17vw,16rem)] leading-[0.9] font-semibold tracking-tight max-sm:[&_[aria-hidden]>span]:block">
            <SplitTitle title={lab.title} accent={lab.accent} />
          </h1>
          <p className="mt-4 max-w-md text-muted">{lab.intro}</p>
          <div className="mt-5 flex flex-col items-start gap-x-8 gap-y-3 font-mono sm:flex-row sm:flex-wrap sm:items-center text-xs tracking-widest uppercase">
            <span className="whitespace-nowrap">{lab.hint} ↓</span>
            <HomeLink className="underline underline-offset-4 pointer-coarse:py-3">
              ← {lab.back}
            </HomeLink>
          </div>
        </div>
      </HeroStage>

      <Section id="lab-portrait" number={1} {...lab.portrait}>
        <p className={intro}>{lab.portrait.text}</p>
        <PortraitDemo {...profile.portrait} replay={lab.portrait.replay} />
      </Section>

      <Section id="lab-type" number={2} light enter={false} {...lab.type}>
        <p className={intro}>{lab.type.text}</p>
        <ScrollWords text={lab.type.statement} />
        <ul data-enter="items" className="mt-16 grid gap-4 sm:grid-cols-3">
          {lab.type.items.map((item) => (
            <li key={item} className="border border-rule p-8 font-serif text-3xl italic">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="lab-terminal" number={3} {...lab.terminal}>
        <p className={intro}>{lab.terminal.text}</p>
        <Terminal {...site.terminal} groups={stack.groups} />
      </Section>

      <Section id="lab-parallax" number={4} light {...lab.parallax}>
        <p className={intro}>{lab.parallax.text}</p>
        <Parallax className="grid gap-6 py-24 sm:grid-cols-3">
          {lab.parallax.cards.map((card, i) => (
            <div key={card} data-depth={DEPTHS[i % DEPTHS.length]} className="grid h-48 place-items-center border border-rule bg-white/60 font-serif text-4xl text-black shadow-xl">
              {card}
            </div>
          ))}
        </Parallax>
      </Section>

      <Section id="lab-keyboard" number={5} enter={false} {...lab.keyboard}>
        <p className={intro}>{lab.keyboard.text}</p>
        <div className="full-bleed">
          <KeyboardStage {...site.work.keyboard} words={lab.keyboard.words} />
        </div>
      </Section>

      <Section id="lab-camera" number={6} enter={false} {...lab.camera}>
        <p className={intro}>{lab.camera.text}</p>
        <div className="full-bleed">
          <CameraStage {...site.gallery.camera} />
        </div>
        <h3 className="font-mono text-xs tracking-widest text-muted uppercase">{lab.camera.partsTitle}</h3>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {names.map(([part, name]) => (
            <li key={part} className="border border-rule p-3 text-center text-sm">
              <div className="aspect-square">
                <Image src={`/images/camera-parts/${part}.webp`} width={240} height={240} unoptimized alt="" aria-hidden="true" className="size-full transition-transform duration-500 hover:scale-110 hover:rotate-12" />
              </div>
              {name}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="lab-ambient" number={7} light enter={false} {...lab.ambient}>
        <p className={intro}>{lab.ambient.text}</p>
        <ul data-enter="items">
          {lab.ambient.items.map((item) => (
            <li key={item.name} className="grid gap-2 border-t border-rule py-5 md:grid-cols-[16rem_1fr]">
              <h3 className="font-serif text-2xl italic">{item.name}</h3>
              <p className="text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
