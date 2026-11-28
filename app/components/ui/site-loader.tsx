// A repeatable pseudo-random number from 0 to 1, so server and client draw the same box.
const noise = (n: number) => {
  const v = Math.sin(n * 53.17) * 43758.5453
  return v - Math.floor(v)
}

const SHADES = ['#f4f1ea', '#c9b29a', '#8f6f58', '#4d4640']

// Three groups of pixels, so each can shimmer and shift on its own.
const pixels = Array.from({ length: 3 }, (_, group) =>
  Array.from({ length: 150 }, (_, i) => {
    const n = group * 150 + i + 1
    return {
      x: (noise(n) * 71.6).toFixed(1),
      y: (noise(n + 0.5) * 98.6).toFixed(1),
      fill: SHADES[Math.floor(noise(n + 0.25) * SHADES.length)],
    }
  }),
)

// One path for each shade of a group: hundreds of separate elements slow phones down at startup.
const groups = pixels.map((group) =>
  SHADES.map((fill) => ({
    fill,
    d: group
      .filter((pixel) => pixel.fill === fill)
      .map(({ x, y }) => `M${x} ${y}h1.4v1.4h-1.4z`)
      .join(''),
  })),
)

/**
 * Covers the page with a box full of pixels while it loads. PixelPortrait marks it done, then
 * carries the same box on: its pixels disperse and build the photograph. It never takes input,
 * so the page can be scrolled at any time.
 */
export default function SiteLoader() {
  return (
    <div data-loader aria-hidden="true" className="site-loader pointer-events-none fixed inset-0 z-[70] grid place-items-center bg-ink">
      {/* Same size and place as the box PixelPortrait draws. */}
      <svg viewBox="0 0 73 100" className="h-[min(52dvh,100vw)] overflow-visible">
        <rect x="-1.2" y="-1.2" width="75.4" height="102.4" pathLength={1} className="loader-outline fill-none stroke-paper/70" vectorEffect="non-scaling-stroke" />
        {groups.map((paths, group) => (
          <g key={group} className="loader-pixels" style={{ animationDelay: `-${group * 0.4}s` }}>
            {paths.map((path) => (
              <path key={path.fill} {...path} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}
