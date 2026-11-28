import { profile, site } from '@/lib/content'
import ExternalLink from '../ui/external-link'

export default function Contact() {
  const { email, emailReady, whatsapp, linkedin, github } = profile.contact
  const row = 'grid gap-2 border-t border-rule py-6 md:grid-cols-[14rem_1fr]'
  const label = 'font-mono text-xs tracking-widest text-muted uppercase'
  const short = (url: string) => url.replace(/^https:\/\/(www\.)?/, '')

  return (
    <>
      <p className="mb-8 max-w-xl text-lg text-muted">{site.contact.text}</p>
      <dl>
        {email && (
          <div className={row}>
            <dt className={label}>{site.contact.email}</dt>
            <dd>
              {emailReady ? (
                <a href={`mailto:${email}`} className="underline underline-offset-4">
                  {email}
                </a>
              ) : (
                <span className="text-muted">
                  {email} ({site.contact.soon})
                </span>
              )}
            </dd>
          </div>
        )}
        {whatsapp && (
          <div className={row}>
            <dt className={label}>{site.contact.whatsapp}</dt>
            <dd>
              {/* wa.me takes the number with country code and digits only. */}
              <ExternalLink href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}>{site.contact.whatsappLink}</ExternalLink>
            </dd>
          </div>
        )}
        {linkedin && (
          <div className={row}>
            <dt className={label}>{site.contact.linkedin}</dt>
            <dd className="break-all">
              <ExternalLink href={linkedin}>{short(linkedin)}</ExternalLink>
            </dd>
          </div>
        )}
        {github && (
          <div className={row}>
            <dt className={label}>{site.contact.github}</dt>
            <dd>
              <ExternalLink href={github}>{short(github)}</ExternalLink>
            </dd>
          </div>
        )}
      </dl>
    </>
  )
}
