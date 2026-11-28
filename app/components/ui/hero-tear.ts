const POINTS = 260

const noise = (n: number) => {
  const v = Math.sin(n * 91.7) * 43758.5453
  return v - Math.floor(v)
}

// Smooth noise around a circle with `steps` bumps, from -0.5 to 0.5.
const wave = (i: number, steps: number) => {
  const at = (i / POINTS) * steps
  const from = Math.floor(at)
  const mix = at - from
  const a = noise(steps * 31 + from)
  const b = noise(steps * 31 + ((from + 1) % steps))
  return a + (b - a) * mix - 0.5
}

// How far each point of the torn edge sticks in or out: broad lobes, then finer and finer fraying.
const jag = Array.from(
  { length: POINTS },
  (_, i) => wave(i, 9) * 0.24 + wave(i, 37) * 0.11 + wave(i, 113) * 0.05 + (noise(i + 1) - 0.5) * 0.025,
)

/**
 * Outline of the hole ripped through the Hero. `amount` runs from 0 (closed) to 1 (the whole
 * screen is gone). It opens as a ragged blob in the middle.
 */
export function tearPoints(amount: number, width: number, height: number) {
  // Large enough that even the deepest notch clears the corners when fully open.
  const reach = (Math.hypot(width, height) / 2) * 1.5
  const radiusX = reach * amount ** 1.35
  const radiusY = reach * amount ** 1.15
  return jag.map((offset, i) => {
    const angle = (i / POINTS) * Math.PI * 2
    return [
      Math.round(width / 2 + Math.cos(angle) * radiusX * (1 + offset)),
      Math.round(height / 2 + Math.sin(angle) * radiusY * (1 + offset)),
    ]
  })
}
