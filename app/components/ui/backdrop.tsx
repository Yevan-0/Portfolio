// A repeatable pseudo-random number from 0 to 1, so every render draws the same sky.
const noise = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453
  return v - Math.floor(v)
}

const stars = Array.from({ length: 320 }, (_, i) => ({
  x: Math.round(noise(i + 1) * 1440),
  // Half of the stars are pulled towards a diagonal band, like a galaxy.
  y: Math.round(i % 2 ? noise(i + 501) * 900 : 820 - noise(i + 1) * 740 + (noise(i + 901) - 0.5) * 260),
  r: i % 23 === 0 ? 1.8 : i % 5 === 0 ? 1.2 : 0.7,
  // Rounded to a few steps of brightness, so that stars can share a path.
  o: (0.25 + noise(i + 301) * 0.6).toFixed(1),
}))

const circle = ({ x, y, r }: { x: number; y: number; r: number }) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`

// Hundreds of separate elements slow phones down at startup.
const sky = Array.from(new Set(stars.map((star) => star.o)), (o) => ({
  o,
  d: stars.filter((star) => star.o === o).map(circle).join(''),
}))

const sparkles = [
  [196, 214, 15],
  [384, 128, 8],
  [1118, 176, 12],
  [1286, 398, 18],
  [166, 566, 10],
  [1012, 96, 7],
  [352, 402, 6],
]

// Nested golden-ratio squares, drawn once and mirrored into the opposite corner.
const squares = 'M180 120H468V408H180ZM468 120H646V298H468ZM536 298H646V408H536ZM468 340H536V408H468ZM468 298H510V340H468Z'

/** Sky and geometry behind the Hero. Decorative only. */
export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="hero-nebula absolute -inset-[10%]" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <g fill="none" stroke="currentColor" className="text-paper/10">
          <path d={squares} />
          <path d={squares} transform="rotate(180 720 450)" />
          <path d="M180 408A288 288 0 0 1 468 120A178 178 0 0 1 646 298A110 110 0 0 1 536 408A68 68 0 0 1 468 340" />
          <path
            d="M180 408A288 288 0 0 1 468 120A178 178 0 0 1 646 298A110 110 0 0 1 536 408A68 68 0 0 1 468 340"
            transform="rotate(180 720 450)"
          />
          <circle cx="720" cy="450" r="420" strokeDasharray="2 9" />
          <circle cx="720" cy="450" r="600" />
        </g>
        <g className="fill-paper">
          {sky.map(({ o, d }) => (
            <path key={o} d={d} opacity={o} />
          ))}
          {sparkles.map(([x, y, size], i) => (
            <path
              key={i}
              className="hero-twinkle"
              style={{ animationDelay: `-${i * 0.8}s` }}
              d={`M${x} ${y - size}Q${x} ${y} ${x + size} ${y}Q${x} ${y} ${x} ${y + size}Q${x} ${y} ${x - size} ${y}Q${x} ${y} ${x} ${y - size}Z`}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
