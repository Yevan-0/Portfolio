import Link from 'next/link'
import { projects, site } from '@/lib/content'
import ExternalLink from '../ui/external-link'
import KeyboardStage from '../ui/keyboard-stage'
import Parallax from '../ui/parallax'
import ProjectVisual from '../ui/project-visual'

const button = 'inline-block rounded-md border border-rule bg-white/60 px-3 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-white pointer-coarse:py-3.5'

// Where the floating tag cards sit around a project's screenshot, and how fast each drifts.
const CHIPS = [
  ['top-16 -left-8', -30],
  ['top-1/4 -right-10', -60],
  ['bottom-10 -left-14', -20],
  ['-bottom-5 right-12', -45],
] as const

export default function Work() {
  return (
    <>
      <div className="full-bleed">
        <KeyboardStage {...site.work.keyboard} words={projects.featured.map((project) => project.name)} />
      </div>

      <ul className="mt-32 space-y-40">
        {projects.featured.map((project, i) => (
          <li key={project.slug}>
            <div data-enter="items" className="mx-auto max-w-2xl">
              <h3 className="drop-cap font-serif text-4xl leading-tight sm:text-6xl">{project.name}</h3>
              <p className="mt-6 font-mono text-xs font-semibold md:sr-only">{project.tags.join(' · ')}</p>
              <p className="mt-4 font-serif text-2xl leading-snug">{project.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={`/projects/${project.slug}`} className={button}>
                  {site.work.caseStudy}
                  <span className="sr-only">: {project.name}</span>
                </Link>
                {project.live && (
                  <ExternalLink href={project.live} className={button}>
                    {site.work.live}
                  </ExternalLink>
                )}
                {project.repo && (
                  <ExternalLink href={project.repo} className={button}>
                    {site.work.code}
                  </ExternalLink>
                )}
              </div>
            </div>

            <div data-enter="block" className={`mt-20 md:w-4/5 ${i % 2 ? 'md:mr-auto' : 'md:ml-auto'}`}>
              <Parallax className="relative">
                <div data-depth="40">
                  <Link
                    href={`/projects/${project.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group block overflow-hidden rounded-xl border border-rule bg-white shadow-2xl shadow-black/20"
                  >
                    <span className="flex items-center gap-2 bg-neutral-900 px-4 py-2.5">
                      <span className="size-2 rounded-full bg-white/30" />
                      <span className="size-2 rounded-full bg-white/30" />
                      <span className="size-2 rounded-full bg-white/30" />
                      <span className="mx-auto truncate font-mono text-[11px] text-white/60">
                        {(project.live || project.repo || '').replace(/^https:\/\//, '').replace(/\/$/, '')}
                      </span>
                    </span>
                    <span className="block overflow-hidden">
                      <span className="block transition-transform duration-700 group-hover:scale-105">
                        <ProjectVisual name={project.name} image={project.image} />
                      </span>
                    </span>
                  </Link>
                </div>
                {project.tags.slice(0, CHIPS.length).map((tag, j) => (
                  <span
                    key={tag}
                    aria-hidden="true"
                    data-depth={CHIPS[j][1]}
                    className={`absolute hidden rounded-lg border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-black shadow-xl shadow-black/15 md:block ${CHIPS[j][0]}`}
                  >
                    {tag}
                  </span>
                ))}
              </Parallax>
            </div>
          </li>
        ))}
      </ul>

      {projects.archive.length > 0 && (
        <>
          <h3 className="mt-40 font-mono text-xs tracking-widest text-muted uppercase">{site.work.archive}</h3>
          <ul data-enter="items" className="mt-4">
            {projects.archive.map((project) => (
              <li key={project.name} className="grid gap-2 border-t border-rule py-5 md:grid-cols-[14rem_1fr_auto] md:items-baseline">
                <h4 className="font-serif text-2xl italic">{project.name}</h4>
                <div>
                  <p className="text-muted">{project.summary}</p>
                  <p className="mt-1 font-mono text-xs text-muted">{project.tags.join(' · ')}</p>
                </div>
                {project.repo && (
                  <ExternalLink href={project.repo} className="text-sm">
                    {site.work.code}
                  </ExternalLink>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
