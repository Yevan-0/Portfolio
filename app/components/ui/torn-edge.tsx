// Deterministic noise, so server and client draw the same tear.
const noise = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

function tear(seed: number, lift: number) {
  const points = Array.from({ length: 161 }, (_, i) => {
    const y = 20 + Math.sin(i / 11 + seed) * 7 + Math.sin(i / 3.3 + seed * 2) * 4 + noise(i + seed * 500) * 7 - lift
    return `L${i * 7.5} ${y.toFixed(1)}`
  })
  return `M0 41${points.join('')}L1200 41Z`
}

/** A ripped-paper edge in the surrounding chapter's background colour. */
export default function TornEdge({ side, seed }: { side: 'top' | 'bottom'; seed: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 h-8 w-full fill-ink sm:h-12 ${
        side === 'top' ? 'bottom-[calc(100%-1px)]' : 'top-[calc(100%-1px)] rotate-180'
      }`}
    >
      <path d={tear(seed, 6)} opacity="0.45" />
      <path d={tear(seed, 0)} />
    </svg>
  )
}
