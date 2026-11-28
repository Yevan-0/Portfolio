// A repeatable pseudo-random number from 0 to 1, so scrolling back and forth draws the same grain.
const noise = (n: number) => {
  const v = Math.sin(n * 78.233) * 43758.5453
  return v - Math.floor(v)
}
// Roughly bell-shaped, from -1 to 1: most values land near the middle.
const bell = (n: number) => noise(n) + noise(n + 0.37) - 1
const clamp = (t: number) => Math.min(1, Math.max(0, t))

// Star dust, in fractions of the screen, clustered along a slanting cloud.
const dust = Array.from({ length: 2600 }, (_, i) => {
  const along = noise(i + 1)
  return {
    x: 0.22 + along * 0.52 + bell(i + 11) * 0.2,
    y: 0.14 + along * 0.7 + bell(i + 23) * 0.24 + Math.sin(along * 7) * 0.08,
    size: noise(i + 31) < 0.04 ? 4 : noise(i + 41) < 0.25 ? 2.5 : 1.5,
    alpha: 0.2 + noise(i + 51) * 0.8,
  }
})

// Bright stars with cross-shaped flares: x, y and flare length.
const flares = [
  [0.4, 0.2, 52],
  [0.57, 0.3, 36],
  [0.22, 0.44, 46],
  [0.62, 0.66, 40],
  [0.76, 0.38, 26],
]

// Torn fibres and grain around each point of the edge.
const GRAINS = 22
const SHADES = ['#020306', '#05080d', '#0d1116', '#242a2f', '#6d6a64', '#cfc8ba', '#fff6e4']
const grain = Array.from({ length: 260 * GRAINS }, (_, i) => {
  const pick = noise(i + 5)
  return {
    out: bell(i + 7),
    side: bell(i + 13),
    size: 1.5 + noise(i + 19) ** 3 * 7,
    // Mostly dark, with a few pale flecks.
    shade: pick > 0.985 ? 6 : pick > 0.955 ? 5 : pick > 0.9 ? 4 : Math.floor(noise(i + 29) * 4),
  }
})

/**
 * Paints what the clip path cannot: a night sky inside the hole that clears to show the next
 * section, and a crumbling grainy rim. `amount` is the same 0 to 1 value that shaped `points`.
 */
export function paintTear(
  context: CanvasRenderingContext2D,
  points: number[][],
  amount: number,
  width: number,
  height: number,
  lite = false,
) {
  context.clearRect(0, 0, width, height)
  if (amount <= 0 || amount >= 1) return

  const hole = new Path2D()
  points.forEach(([x, y], i) => (i ? hole.lineTo(x, y) : hole.moveTo(x, y)))
  hole.closePath()

  const sky = 1 - clamp((amount - 0.3) / 0.45)
  if (sky > 0) {
    context.save()
    context.clip(hole)
    context.globalAlpha = sky
    context.fillStyle = '#03060b'
    context.fillRect(0, 0, width, height)

    const cloud = context.createRadialGradient(width * 0.46, height * 0.54, 0, width * 0.46, height * 0.54, width * 0.3)
    cloud.addColorStop(0, 'rgb(150 158 164 / 0.28)')
    cloud.addColorStop(1, 'rgb(150 158 164 / 0)')
    context.fillStyle = cloud
    context.fillRect(0, 0, width, height)

    // The dust spreads outwards a little as the hole opens.
    const swell = 1 + amount * 0.35
    context.fillStyle = '#f2efe6'
    for (let i = 0; i < dust.length; i += lite ? 4 : 1) {
      const star = dust[i]
      context.globalAlpha = sky * star.alpha
      context.fillRect(width / 2 + (star.x - 0.5) * width * swell, height / 2 + (star.y - 0.5) * height * swell, star.size, star.size)
    }

    context.globalAlpha = sky
    for (const [fx, fy, length] of flares) {
      const x = fx * width
      const y = fy * height
      const glow = context.createRadialGradient(x, y, 0, x, y, length * 0.45)
      glow.addColorStop(0, 'rgb(255 255 255 / 0.95)')
      glow.addColorStop(1, 'rgb(255 255 255 / 0)')
      context.fillStyle = glow
      context.fillRect(x - length, y - length, length * 2, length * 2)
      context.fillStyle = 'rgb(255 250 238 / 0.85)'
      context.fillRect(x - length, y - 0.75, length * 2, 1.5)
      context.fillRect(x - 0.75, y - length, 1.5, length * 2)
    }
    context.restore()
  }

  const rim = 1 - clamp((amount - 0.75) / 0.25)
  const spread = 18 + amount * 90

  // A soft shadow under the grain, so no hard edge shows through.
  context.strokeStyle = '#020306'
  context.lineJoin = 'round'
  for (const [wide, alpha] of [[spread * 1.3, 0.16], [spread * 0.8, 0.24], [spread * 0.35, 0.4]]) {
    context.lineWidth = wide
    context.globalAlpha = rim * alpha
    context.stroke(hole)
  }

  points.forEach(([x, y], i) => {
    const length = Math.hypot(x - width / 2, y - height / 2) || 1
    const nx = (x - width / 2) / length
    const ny = (y - height / 2) / length
    for (let j = 0; j < GRAINS; j += lite ? 3 : 1) {
      const fleck = grain[i * GRAINS + j]
      const out = fleck.out * spread
      const side = fleck.side * spread * 0.5
      const px = x + nx * out - ny * side
      const py = y + ny * out + nx * side
      if (px < -8 || py < -8 || px > width || py > height) continue
      context.globalAlpha = rim * (fleck.shade > 3 ? 0.8 : 0.92)
      context.fillStyle = SHADES[fleck.shade]
      context.fillRect(px, py, fleck.size, fleck.size)
    }
  })
  context.globalAlpha = 1
}
