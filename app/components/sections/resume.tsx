import { profile, site } from '@/lib/content'

const button = 'inline-block rounded-full border border-paper/30 px-6 py-3 text-sm transition-colors hover:border-paper'

/** Downloads the CV when one is set. Otherwise asks for it by email, or on LinkedIn until email works. */
export default function Resume() {
  const { email, emailReady, linkedin } = profile.contact
  const mail = email && emailReady ? `mailto:${email}?subject=${encodeURIComponent(site.resume.subject)}` : ''

  return (
    <div className="flex flex-col items-start gap-6">
      <p className="max-w-xl text-lg text-muted">{site.resume.text}</p>
      {profile.cv ? (
        <a href={profile.cv} download className={button}>
          {site.resume.download}
        </a>
      ) : mail ? (
        <a href={mail} className={button}>
          {site.resume.request}
        </a>
      ) : (
        linkedin && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className={button}>
            {site.resume.request}
            <span className="sr-only"> {site.work.newTab}</span>
          </a>
        )
      )}
    </div>
  )
}
