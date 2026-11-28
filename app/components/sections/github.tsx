import Image from 'next/image'
import { githubConfig, site } from '@/lib/content'
import { getContributions, getGitHub } from '@/lib/github'
import ExternalLink from '../ui/external-link'

const shade = (count: number) =>
  count === 0 ? 'bg-paper/8' : count < 3 ? 'bg-paper/30' : count < 6 ? 'bg-paper/55' : count < 10 ? 'bg-paper/75' : 'bg-paper'

export default async function GitHub() {
  const [data, calendar] = await Promise.all([getGitHub(), getContributions()])

  if (!data) {
    return (
      <p className="text-muted">
        {site.github.unavailable}{' '}
        <ExternalLink href={`https://github.com/${githubConfig.username}`}>{site.github.profile}</ExternalLink>
      </p>
    )
  }

  const counts = [
    [site.github.repositories, data.repositories],
    [site.github.followers, data.followers],
    [site.github.stars, data.stars],
  ] as const

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
        <div className="flex items-center gap-4">
          <Image src={data.avatar} alt="" width={64} height={64} className="rounded-full" />
          <div>
            <p className="font-semibold">{data.name}</p>
            <ExternalLink href={`https://github.com/${data.login}`} className="text-sm text-muted">
              {site.github.profile}
            </ExternalLink>
          </div>
        </div>
        <dl className="flex gap-8">
          {counts.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="font-mono text-xs text-muted">{label}</dt>
              <dd className="font-serif text-4xl italic">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {calendar && (
        <figure>
          <div aria-hidden="true" className="overflow-x-auto pb-2">
            <div className="flex w-max gap-[3px]">
              {calendar.weeks.map((week) => (
                <div key={week.contributionDays[0]?.date} className="flex flex-col gap-[3px]">
                  {week.contributionDays.map((day) => (
                    <span key={day.date} title={`${day.date}: ${day.contributionCount}`} className={`size-[11px] ${shade(day.contributionCount)}`} />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <figcaption className="mt-2 font-mono text-xs text-muted">
            {calendar.totalContributions} {site.github.contributions}
          </figcaption>
        </figure>
      )}

      <div>
        <h3 className="font-mono text-xs tracking-widest text-muted uppercase">{site.github.top}</h3>
        <ul className="mt-4 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {data.recent.map((repo) => (
            <li key={repo.name} className="flex flex-col items-start gap-2 bg-ink p-5">
              <ExternalLink href={repo.html_url} className="font-semibold break-all">
                {repo.name}
              </ExternalLink>
              {repo.description && <p className="text-sm text-muted">{repo.description}</p>}
              {repo.language && <p className="mt-auto font-mono text-xs text-muted">{repo.language}</p>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
