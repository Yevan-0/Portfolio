import { site, stack } from '@/lib/content'
import Terminal from '../ui/terminal'

export default function Stack() {
  return <Terminal {...site.terminal} groups={stack.groups} />
}
