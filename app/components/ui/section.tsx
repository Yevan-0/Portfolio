import SplitTitle from './split-title'
import TornEdge from './torn-edge'

type Props = {
  id: string
  number: number
  title: string
  accent: string
  /** A cream chapter with torn edges. */
  light?: boolean
  /** Whether the body enters as one block. Off for bodies that animate themselves. */
  enter?: boolean
  children: React.ReactNode
}

export default function Section({ id, number, title, accent, light, enter = true, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`px-5 py-28 text-paper sm:px-10 xl:px-44 ${light ? 'chapter-light relative z-[1] bg-ink' : ''}`}
    >
      {light && <TornEdge side="top" seed={number} />}
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-muted">§ {String(number).padStart(2, '0')}</p>
        <h2
          id={`${id}-title`}
          data-enter="title"
          data-drift
          className="mt-3 text-[clamp(3rem,10vw,9rem)] leading-[0.95] font-semibold tracking-tight"
        >
          <SplitTitle title={title} accent={accent} />
        </h2>
        <div data-enter={enter ? 'block' : undefined} className="mt-16">
          {children}
        </div>
      </div>
      {light && <TornEdge side="bottom" seed={number + 7} />}
    </section>
  )
}
