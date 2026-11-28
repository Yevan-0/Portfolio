import Link from 'next/link'
import { site } from '@/lib/content'

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-start justify-center gap-6 px-5 sm:px-10">
      <h1 className="font-serif text-6xl italic">{site.notFound.title}</h1>
      <p className="text-muted">{site.notFound.body}</p>
      <Link href="/" className="underline underline-offset-4">
        {site.notFound.home}
      </Link>
    </div>
  )
}
