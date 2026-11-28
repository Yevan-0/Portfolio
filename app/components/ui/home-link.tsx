'use client'

import Link from 'next/link'
import { useMainSite } from './use-main-site'

/** A link back to the portfolio that also works from the lab subdomain. */
export default function HomeLink({ className, children }: { className: string; children: React.ReactNode }) {
  const main = useMainSite()
  return (
    <Link href={`${main}/`} className={className}>
      {children}
    </Link>
  )
}
