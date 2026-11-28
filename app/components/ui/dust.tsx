const GOLDEN = 0.618034

// Positions come from the golden ratio, so server and client render the same markup.
const motes = Array.from({ length: 55 }, (_, i) => ({
  left: `${(((i + 1) * GOLDEN) % 1) * 100}%`,
  top: `${(((i + 1) * GOLDEN * GOLDEN * 7) % 1) * 100}%`,
  size: i % 7 === 0 ? 3 : 2,
  opacity: 0.2 + ((i * 13) % 10) / 25,
  animationDuration: `${9 + (i % 8) * 2}s`,
  animationDelay: `-${i % 11}s`,
}))

/** Slowly drifting specks that give the Hero depth. Decorative only. */
export default function Dust() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
      {motes.map(({ size, ...style }, i) => (
        <span key={i} className="hero-mote absolute bg-paper" style={{ ...style, width: size, height: size }} />
      ))}
    </div>
  )
}
