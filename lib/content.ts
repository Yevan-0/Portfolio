// All displayed content lives in content/*.json. It is checked here at build time,
// so a bad edit fails the build with the file and field instead of rendering wrongly.
import siteJson from '@/content/site.json'
import profileJson from '@/content/profile.json'
import timelineJson from '@/content/timeline.json'
import stackJson from '@/content/stack.json'
import projectsJson from '@/content/projects.json'
import photosJson from '@/content/photos.json'
import githubJson from '@/content/github.json'
import labJson from '@/content/lab.json'

// 'string?' may be empty or missing. A one-item array describes a list.
type Shape = 'string' | 'string?' | 'boolean' | 'number' | readonly [Shape] | { readonly [key: string]: Shape }

type Infer<S> = S extends 'string' | 'string?'
  ? string
  : S extends 'boolean'
    ? boolean
    : S extends 'number'
      ? number
    : S extends readonly [infer Item]
      ? Infer<Item>[]
      : { [K in keyof S]: Infer<S[K]> }

function check(value: unknown, shape: Shape, file: string, field: string): void {
  const fail = (expected: string): never => {
    throw new Error(`content/${file}: field "${field}" must be ${expected}`)
  }

  if (shape === 'string') {
    if (typeof value !== 'string' || !value.trim()) fail('a non-empty string')
    return
  }
  if (shape === 'string?') {
    if (value !== undefined && typeof value !== 'string') fail('a string')
    return
  }
  if (shape === 'boolean') {
    if (typeof value !== 'boolean') fail('true or false')
    return
  }

  if (shape === 'number') {
    if (typeof value !== 'number' || !(value > 0)) fail('a number above zero')
    return
  }

  if (Array.isArray(shape)) {
    if (!Array.isArray(value)) fail('a list')
    const items = value as unknown[]
    items.forEach((item, i) => check(item, shape[0], file, `${field}[${i}]`))
    return
  }

  if (typeof value !== 'object' || value === null || Array.isArray(value)) fail('an object')
  for (const [key, child] of Object.entries(shape)) {
    check((value as Record<string, unknown>)[key], child, file, field ? `${field}.${key}` : key)
  }
}

function load<const S extends Shape>(file: string, data: unknown, shape: S): Infer<S> {
  check(data, shape, file, '')
  return data as Infer<S>
}

const heading = { title: 'string', accent: 'string' } as const

export const site = load('site.json', siteJson, {
  meta: { title: 'string', description: 'string' },
  nav: {
    label: 'string',
    brand: 'string',
    skip: 'string',
    openMenu: 'string',
    closeMenu: 'string',
    links: [{ label: 'string', section: 'string' }],
  },
  header: {
    currently: { label: 'string', value: 'string' },
    basedIn: { label: 'string', value: 'string', timeZone: 'string' },
    navigation: 'string',
  },
  hero: { explore: 'string' },
  sections: {
    about: heading,
    experience: heading,
    stack: heading,
    work: heading,
    github: heading,
    resume: heading,
    gallery: heading,
    contact: heading,
  },
  timeline: { work: 'string', education: 'string' },
  terminal: { title: 'string', prompt: 'string', command: 'string' },
  work: {
    keyboard: { label: 'string', title: 'string', parts: ['string'] },
    archive: 'string',
    caseStudy: 'string',
    live: 'string',
    code: 'string',
    overview: 'string',
    highlights: 'string',
    stack: 'string',
    next: 'string',
    back: 'string',
    newTab: 'string',
  },
  github: {
    followers: 'string',
    repositories: 'string',
    stars: 'string',
    profile: 'string',
    contributions: 'string',
    top: 'string',
    unavailable: 'string',
  },
  resume: { text: 'string', download: 'string', request: 'string', subject: 'string' },
  gallery: { text: 'string', soon: 'string', camera: { label: 'string', title: 'string', parts: ['string'] } },
  contact: { text: 'string', email: 'string', whatsapp: 'string', whatsappLink: 'string', linkedin: 'string', github: 'string', soon: 'string' },
  domains: { main: 'string', lab: 'string' },
  footer: { note: 'string', copyright: 'string', lab: 'string' },
  notFound: { title: 'string', body: 'string', home: 'string' },
})

export const profile = load('profile.json', profileJson, {
  firstName: 'string',
  lastName: 'string',
  role: 'string',
  location: 'string',
  intro: 'string',
  portrait: { src: 'string', alt: 'string' },
  about: ['string'],
  contact: { email: 'string?', emailReady: 'boolean', whatsapp: 'string?', linkedin: 'string?', github: 'string?' },
  cv: 'string?',
})

const entry = { title: 'string', place: 'string', period: 'string', points: ['string'] } as const

export const timeline = load('timeline.json', timelineJson, { work: [entry], education: [entry] })

export const stack = load('stack.json', stackJson, { groups: [{ name: 'string', items: ['string'] }] })

export const projects = load('projects.json', projectsJson, {
  featured: [
    {
      slug: 'string',
      name: 'string',
      summary: 'string',
      overview: 'string',
      highlights: ['string'],
      tags: ['string'],
      repo: 'string?',
      live: 'string?',
      image: 'string?',
    },
  ],
  archive: [{ name: 'string', summary: 'string', tags: ['string'], repo: 'string?' }],
})

export const { photos } = load('photos.json', photosJson, {
  photos: [{ src: 'string', alt: 'string', caption: 'string', date: 'string', width: 'number', height: 'number' }],
})

export const githubConfig = load('github.json', githubJson, { username: 'string', hide: ['string'] })

const block = { title: 'string', accent: 'string', text: 'string' } as const

export const lab = load('lab.json', labJson, {
  meta: { title: 'string', description: 'string' },
  title: 'string',
  accent: 'string',
  intro: 'string',
  hint: 'string',
  back: 'string',
  portrait: { ...block, replay: 'string' },
  type: { ...block, statement: 'string', items: ['string'] },
  terminal: block,
  parallax: { ...block, cards: ['string'] },
  keyboard: { ...block, words: ['string'] },
  camera: { ...block, partsTitle: 'string', partNames: { front: 'string', iris: 'string', focus: 'string', element: 'string', dial: 'string', shutter: 'string', mount: 'string', sensor: 'string', rear: 'string', barrel: 'string' } },
  ambient: { ...block, items: [{ name: 'string', text: 'string' }] },
})

/** Sections in page order. One with nothing to show is not rendered and gets no navigation link. */
const sections = {
  about: profile.about.length > 0,
  experience: timeline.work.length + timeline.education.length > 0,
  stack: stack.groups.length > 0,
  work: projects.featured.length + projects.archive.length > 0,
  github: true,
  resume: Boolean(profile.cv || profile.contact.email || profile.contact.linkedin),
  gallery: true,
  contact: Boolean(profile.contact.email || profile.contact.whatsapp || profile.contact.linkedin || profile.contact.github),
}

export type SectionId = keyof typeof sections

export const visibleSections = (Object.keys(sections) as SectionId[]).filter((id) => sections[id])

export const navLinks = site.nav.links.filter((link) => visibleSections.includes(link.section as SectionId))
