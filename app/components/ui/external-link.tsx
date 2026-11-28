import { site } from '@/lib/content'

export default function ExternalLink({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 hover:text-paper pointer-coarse:inline-block pointer-coarse:py-3 ${className}`}>
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> {site.work.newTab}</span>
    </a>
  )
}
