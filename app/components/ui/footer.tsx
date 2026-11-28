import Link from 'next/link'
import { site } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="flex flex-col gap-2 border-t border-rule px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:justify-between sm:px-10">
      <span>{site.footer.copyright}</span>
      <Link href="/lab-yevanda" className="underline underline-offset-4 pointer-coarse:py-3">
        {site.footer.lab}
      </Link>
      <span>{site.footer.note}</span>
    </footer>
  )
}
