'use client'

import { useEffect, useRef, useState } from 'react'

type Props = {
  title: string
  prompt: string
  command: string
  groups: { name: string; items: string[] }[]
}

/** A terminal window that types its command when scrolled into view, then lists the stack. */
export default function Terminal({ title, prompt, command, groups }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  // null until the browser decides to animate, so the full listing is rendered without script.
  const [typed, setTyped] = useState<number | null>(null)
  const done = typed === null || typed >= command.length

  useEffect(() => {
    const node = ref.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer: ReturnType<typeof setInterval> | undefined
    let count = 0

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          if (!timer) setTyped(0)
          return
        }
        observer.disconnect()
        timer = setInterval(() => {
          setTyped(++count)
          if (count >= command.length) clearInterval(timer)
        }, 70)
      },
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      clearInterval(timer)
    }
  }, [command])

  return (
    <div ref={ref} className="border border-rule bg-paper/[0.03] font-mono text-xs sm:text-sm">
      <div aria-hidden="true" className="flex items-center gap-2 border-b border-rule px-4 py-3">
        <span className="size-2.5 rounded-full bg-paper/25" />
        <span className="size-2.5 rounded-full bg-paper/25" />
        <span className="size-2.5 rounded-full bg-paper/25" />
        <span className="mx-auto pr-12 text-xs text-muted">{title}</span>
      </div>
      <div className="p-5 sm:p-8">
        <p aria-hidden="true">
          <span className="text-muted">{prompt}</span> {command.slice(0, typed ?? command.length)}
          <span className="terminal-caret" />
        </p>
        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 lg:grid-cols-3">
          {groups.map((group, i) => (
            <div
              key={group.name}
              className={`transition duration-500 ${done ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <h3 className="text-muted">{group.name.toLowerCase().replace(/ /g, '-')}/</h3>
              <ul className="mt-1">
                {group.items.map((item) => (
                  <li key={item} className="w-fit px-1 transition-colors hover:bg-paper hover:text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
