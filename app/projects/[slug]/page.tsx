import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects, site } from '@/lib/content'
import ExternalLink from '../../components/ui/external-link'
import ProjectVisual from '../../components/ui/project-visual'
import SplitTitle from '../../components/ui/split-title'

type Props = { params: Promise<{ slug: string }> }

// Only the slugs in projects.json exist. Anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return projects.featured.map(({ slug }) => ({ slug }))
}

const find = (slug: string) => projects.featured.findIndex((project) => project.slug === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects.featured[find((await params).slug)]
  return project ? { title: `${project.name} | ${site.nav.brand}`, description: project.summary } : {}
}

export default async function ProjectPage({ params }: Props) {
  const index = find((await params).slug)
  if (index < 0) notFound()
  const project = projects.featured[index]
  const next = projects.featured[(index + 1) % projects.featured.length]
  const label = 'font-mono text-xs tracking-widest text-muted uppercase'

  return (
    <article className="mx-auto max-w-4xl px-5 pt-32 pb-20 sm:px-10">
      <Link href="/#work" className="text-sm underline underline-offset-4 pointer-coarse:inline-block pointer-coarse:py-3">
        ← {site.work.back}
      </Link>
      <h1 data-enter="title" className="mt-8 text-5xl sm:text-8xl">
        <SplitTitle title="" accent={project.name} />
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {project.live && <ExternalLink href={project.live}>{site.work.live}</ExternalLink>}
        {project.repo && <ExternalLink href={project.repo}>{site.work.code}</ExternalLink>}
      </div>
      <div data-enter="block" className="mt-10">
        <ProjectVisual name={project.name} image={project.image} />
      </div>

      <h2 className={`mt-14 ${label}`}>{site.work.overview}</h2>
      <p className="mt-3 max-w-2xl leading-relaxed">{project.overview}</p>

      <h2 className={`mt-10 ${label}`}>{site.work.highlights}</h2>
      <ul data-enter="items" className="mt-3 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <h2 className={`mt-10 ${label}`}>{site.work.stack}</h2>
      <p className="mt-3 font-mono text-sm">{project.tags.join(' · ')}</p>

      {next.slug !== project.slug && (
        <Link href={`/projects/${next.slug}`} className="mt-16 block border-t border-rule pt-8">
          <span className={label}>{site.work.next}</span>
          <span className="mt-2 block font-serif text-4xl italic">{next.name} →</span>
        </Link>
      )}
    </article>
  )
}
