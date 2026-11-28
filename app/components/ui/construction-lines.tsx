// Each line is given a length of 1, so one CSS animation (globals.css) can draw all of them.
const line = (order: number) => ({ pathLength: 1, style: { animationDelay: `${order * 0.12}s` } })

/** Decorative golden-ratio geometry. Never receives pointer input or screen reader focus. */
export default function ConstructionLines() {
  return (
    <svg
      data-lines
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-rule"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
    >
      {[440, 580, 720, 860, 1000].map((x) => (
        <path key={x} {...line(Math.abs(x - 720) / 140)} d={`M${x} 0V900`} />
      ))}
      <path {...line(2)} d="M0 140L1440 760" />
      <path {...line(3)} d="M0 760L1440 140" />
      <path {...line(4)} d="M0 334H1440" />
      <path {...line(5)} d="M0 566H1440" />
      <circle {...line(6)} cx="720" cy="222" r="228" />
      <circle {...line(7)} cx="720" cy="678" r="228" />
      <path {...line(8)} d="M580 334H860V566H580Z" className="text-paper/40" />
    </svg>
  )
}
