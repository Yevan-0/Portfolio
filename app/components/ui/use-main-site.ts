'use client'

import { useSyncExternalStore } from 'react'
import { site } from '@/lib/content'

const never = () => () => {}

/**
 * What to put before a link to the main site. On the lab subdomain, "/" is the lab itself, so
 * links home need the main domain. Everywhere else they stay relative.
 */
export function useMainSite() {
  return useSyncExternalStore(
    never,
    () => (window.location.hostname === site.domains.lab ? `https://${site.domains.main}` : ''),
    () => '',
  )
}
