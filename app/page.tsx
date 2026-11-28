import { profile, site, visibleSections, type SectionId } from '@/lib/content'
import Hero from './components/ui/hero'
import ScrollWords from './components/ui/scroll-words'
import Section from './components/ui/section'
import Contact from './components/sections/contact'
import Experience from './components/sections/experience'
import Gallery from './components/sections/gallery'
import GitHub from './components/sections/github'
import Resume from './components/sections/resume'
import Stack from './components/sections/stack'
import Work from './components/sections/work'

function About() {
  return (
    <div className="max-w-4xl space-y-8">
      {profile.about.map((paragraph) => (
        <ScrollWords key={paragraph} text={paragraph} />
      ))}
    </div>
  )
}

const bodies: Record<SectionId, () => React.ReactNode> = {
  about: About,
  experience: Experience,
  stack: Stack,
  work: Work,
  github: GitHub,
  resume: Resume,
  gallery: Gallery,
  contact: Contact,
}

export default function Home() {
  return (
    <>
      <Hero />
      {visibleSections.map((id, i) => {
        const Body = bodies[id]
        return (
          <Section key={id} id={id} number={i + 1} light={i % 2 === 1} enter={id !== 'work' && id !== 'gallery'} {...site.sections[id]}>
            <Body />
          </Section>
        )
      })}
    </>
  )
}
