import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// A 75% keyboard built from primitives, so there is no model file to download.
// Each row is 15 units wide: [legend, width].
const row = (keys: string, width = 1): [string, number][] => keys.split(' ').map((key) => [key, width])

const LAYOUT: [string, number][][] = [
  [...row('esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12'), ['del', 2]],
  [...row('` 1 2 3 4 5 6 7 8 9 0 - ='), ['⌫', 2]],
  [['tab', 1.5], ...row('Q W E R T Y U I O P [ ]'), ['\\', 1.5]],
  [['caps', 1.75], ...row("A S D F G H J K L ; '"), ['enter', 2.25]],
  [['shift', 2.25], ...row('Z X C V B N M , . /'), ['shift', 2.75]],
  [...row('ctrl win alt', 1.25), ['', 6.25], ...row('alt fn ← ↓ →')],
]

const ACCENTS = new Set(['esc', 'enter'])

// Deterministic scatter, so the keyboard breaks the same way every time.
const noise = (n: number) => {
  const x = Math.sin(n * 91.7) * 43758.5453
  return x - Math.floor(x) - 0.5
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const ease = (value: number) => value * value * (3 - 2 * value)
const mix = (from: number, to: number, share: number) => from + (to - from) * share

// Spacing of keycaps when they spell a title, and the camera's height angle while they do.
const PITCH = 1.04
const LINE = 1.15
const FACING = 0.25

type Slot = { letter: string; x: number; y: number }

/** Wraps a title into centred lines of keycap slots. Spaces leave a gap and use no key. */
function spell(title: string, perLine: number) {
  const lines: string[] = []
  for (const word of title.toUpperCase().split(' ')) {
    const last = lines.at(-1)
    if (last && last.length + word.length < perLine) lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
  }
  const slots: Slot[] = lines.flatMap((line, row) =>
    Array.from(line).flatMap((letter, i) =>
      letter === ' ' ? [] : [{ letter, x: (i - (line.length - 1) / 2) * PITCH, y: ((lines.length - 1) / 2 - row) * LINE }],
    ),
  )
  return { slots, width: Math.max(...lines.map((line) => line.length)) * PITCH, height: lines.length * LINE }
}

type Part = {
  object: THREE.Object3D
  home: THREE.Vector3
  away: THREE.Vector3
  spin: THREE.Euler
  /** Share of the scroll this part waits before it starts to move. */
  delay: number
}

export function createKeyboard(canvas: HTMLCanvasElement, titles: string[]) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200)
  const board = new THREE.Group()
  scene.add(board)

  scene.add(new THREE.HemisphereLight(0xfff4e0, 0x1a1830, 1.5))
  const key = new THREE.DirectionalLight(0xffffff, 2.2)
  key.position.set(-6, 12, 8)
  const rim = new THREE.DirectionalLight(0xd8a25a, 2.5)
  rim.position.set(10, 3, -8)
  scene.add(key, rim)

  const owned: { dispose: () => void }[] = []
  const keep = <T extends { dispose: () => void }>(item: T) => {
    owned.push(item)
    return item
  }
  const material = (color: number, roughness = 0.55, metalness = 0.1) =>
    keep(new THREE.MeshStandardMaterial({ color, roughness, metalness }))

  const cream = material(0xe9e4d6)
  const slate = material(0x34322f)
  const accent = material(0xb8563a)
  const aluminium = material(0x23242a, 0.35, 0.85)
  const brass = material(0xc9a45c, 0.3, 0.9)
  const circuit = material(0x1f4a38, 0.6, 0.2)
  const smoke = material(0x15151a, 0.4, 0.2)
  const stemRed = material(0xc4483a, 0.4)

  const parts: Part[] = []
  const add = (object: THREE.Object3D, x: number, y: number, z: number, away: [number, number, number], delay = 0, spin: [number, number, number] = [0, 0, 0]) => {
    object.position.set(x, y, z)
    board.add(object)
    parts.push({ object, home: object.position.clone(), away: new THREE.Vector3(...away), spin: new THREE.Euler(...spin), delay })
  }
  const box = (width: number, height: number, depth: number, radius: number, surface: THREE.Material) =>
    new THREE.Mesh(keep(new RoundedBoxGeometry(width, height, depth, 3, radius)), surface)

  // Case, circuit board and switch plate.
  add(box(15.7, 0.7, 6.7, 0.25, aluminium), 0, 0, 0, [0, -3.4, 0])
  const pcb = new THREE.Group()
  pcb.add(box(15.1, 0.1, 6.1, 0.04, circuit))
  const pad = keep(new THREE.BoxGeometry(0.22, 0.04, 0.12))
  const solder = new THREE.InstancedMesh(pad, brass, 180)
  const spot = new THREE.Matrix4()
  for (let i = 0; i < 180; i++) solder.setMatrixAt(i, spot.makeTranslation(noise(i) * 14.4, 0.07, noise(i + 400) * 5.5))
  pcb.add(solder)
  add(pcb, 0, 0.42, 0, [0, -2, 0])
  add(box(15.2, 0.1, 6.2, 0.04, brass), 0, 0.58, 0, [0, -0.9, 0])

  // Shared switch pieces.
  const lower = keep(new RoundedBoxGeometry(0.62, 0.26, 0.62, 2, 0.05))
  const upper = keep(new RoundedBoxGeometry(0.54, 0.18, 0.54, 2, 0.05))
  const stemX = keep(new THREE.BoxGeometry(0.26, 0.24, 0.08))
  const stemZ = keep(new THREE.BoxGeometry(0.08, 0.24, 0.26))
  const coil = new THREE.CatmullRomCurve3(
    Array.from({ length: 51 }, (_, i) => new THREE.Vector3(Math.cos((i / 10) * Math.PI * 2) * 0.13, (i / 50) * 0.34, Math.sin((i / 10) * Math.PI * 2) * 0.13)),
  )
  const spring = keep(new THREE.TubeGeometry(coil, 70, 0.022, 5))

  const stemCross = keep(mergeGeometries([stemX, stemZ]))

  // Each kind of switch part is drawn in one call. The parts move invisible stand-ins, whose
  // positions are copied into the instances before every frame.
  const batches = new Map<THREE.BufferGeometry, { surface: THREE.Material; standIns: THREE.Object3D[]; mesh?: THREE.InstancedMesh }>()
  const standIn = (shape: THREE.BufferGeometry, surface: THREE.Material) => {
    const batch = batches.get(shape) ?? { surface, standIns: [] }
    batches.set(shape, batch)
    const object = new THREE.Object3D()
    batch.standIns.push(object)
    return object
  }

  const legend = (text: string, width: number, dark: boolean) => {
    const surface = document.createElement('canvas')
    surface.width = Math.round(96 * width)
    surface.height = 96
    const context = surface.getContext('2d', { willReadFrequently: true })!
    context.fillStyle = dark ? '#f1ece0' : '#2a2825'
    context.font = `600 ${text.length > 1 ? 24 : 38}px system-ui, sans-serif`
    context.fillText(text, 14, text.length > 1 ? 34 : 46)
    const texture = keep(new THREE.CanvasTexture(surface))
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 4
    return keep(new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }))
  }

  // Plain one-unit keys are the ones that can spell.
  const spellers: { cap: THREE.Object3D; print: THREE.Mesh; printed: THREE.Material }[] = []
  const glyphs = new Map<string, THREE.Material>()
  const glyph = (letter: string) => {
    let surface = glyphs.get(letter)
    if (surface) return surface
    const drawing = document.createElement('canvas')
    drawing.width = 107
    drawing.height = 96
    const context = drawing.getContext('2d', { willReadFrequently: true })!
    context.fillStyle = '#1d1b18'
    context.font = '700 68px system-ui, sans-serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(letter, 53, 52)
    const texture = keep(new THREE.CanvasTexture(drawing))
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 4
    surface = keep(new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }))
    glyphs.set(letter, surface)
    return surface
  }

  let n = 0
  LAYOUT.forEach((keys, r) => {
    let left = -7.5
    for (const [text, width] of keys) {
      const x = left + width / 2
      const z = r - 2.5
      left += width
      n++
      const delay = ((x + 7.5) / 15) * 0.25
      const dark = ACCENTS.has(text) || r === 0 || (text.length !== 1 && text !== '')
      const surface = ACCENTS.has(text) ? accent : dark ? slate : cream

      // Keycap: a rounded box narrowed towards the top.
      const shape = keep(new RoundedBoxGeometry(width - 0.08, 0.5, 0.92, 3, 0.1))
      const position = shape.attributes.position
      for (let i = 0; i < position.count; i++) {
        const taper = 1 - (position.getY(i) + 0.25) * 0.3
        position.setXYZ(i, position.getX(i) * (1 - (1 - taper) / width), position.getY(i), position.getZ(i) * taper)
      }
      shape.computeVertexNormals()
      const cap = new THREE.Mesh(shape, surface)
      if (text) {
        const print = new THREE.Mesh(keep(new THREE.PlaneGeometry((width - 0.08) * 0.8, 0.66)), legend(text, width, dark))
        print.rotation.x = -Math.PI / 2
        print.position.y = 0.256
        cap.add(print)
        if (surface === cream && width === 1) spellers.push({ cap, print, printed: print.material })
      }
      add(cap, x, 1.42, z, [x * 0.18 + noise(n) * 1.2, 3.1 + noise(n + 100) * 1.4, z * 0.3 + noise(n + 200)], delay, [noise(n + 300) * 1.4, noise(n + 400), noise(n + 500) * 1.4])

      const stem = standIn(stemCross, stemRed)
      add(stem, x, 1.14, z, [x * 0.08, 1.9 + noise(n + 600) * 0.5, z * 0.12], delay, [0, noise(n) * 3, 0])
      add(standIn(upper, smoke), x, 0.99, z, [x * 0.06, 1.15, z * 0.1], delay, [noise(n + 700) * 0.6, 0, noise(n + 800) * 0.6])
      add(standIn(spring, brass), x, 0.74, z, [x * 0.04, 0.55 + noise(n + 900) * 0.4, z * 0.06], delay)
      add(standIn(lower, smoke), x, 0.73, z, [x * 0.02, 0, z * 0.03], delay)
    }
  })

  for (const [shape, batch] of batches) {
    batch.mesh = keep(new THREE.InstancedMesh(shape, batch.surface, batch.standIns.length))
    batch.mesh.frustumCulled = false
    board.add(batch.mesh)
  }

  // Spread each title's letters across the board, so they fly in from all over.
  const order = new Map(spellers.map((_, j) => [spellers[(j * 17) % spellers.length].cap, j]))
  let words = titles.map((title) => spell(title, 13))

  const face = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2 - FACING)
  const flip = new THREE.Quaternion()
  const across = new THREE.Vector3(1, 0, 0)
  const start = new THREE.Vector3()
  const goal = new THREE.Vector3()
  const facing = new THREE.Quaternion()

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    words = titles.map((title) => spell(title, camera.aspect < 1 ? 8 : 13))
    camera.updateProjectionMatrix()
  }

  return {
    /** Prepares the shaders without blocking the page, where the browser can. */
    compile: () => renderer.compileAsync(scene, camera),
    resize,
    /**
     * `broken` runs from 0 (assembled) to 1 (apart); `gather` from 0 to 1 as keys line up into
     * the first title; `at` is the position in the list of titles, fractions being in between.
     * `tilt` is the pointer, each axis -1 to 1.
     */
    render(broken: number, tilt: { x: number; y: number }, time: number, gather = 0, at = 0) {
      const loose = 1 - gather
      board.rotation.y = (-0.45 + broken * 0.75) * loose + tilt.x * mix(0.18, 0.08, gather)
      board.rotation.x = tilt.y * 0.08 * loose
      board.position.y = Math.sin(time / 1400) * 0.12 * loose
      board.updateMatrixWorld()

      // Hold on each title, then move to the next.
      const first = Math.max(0, Math.min(words.length - 2, Math.floor(at)))
      const share = ease(clamp((at - first - 0.3) / 0.4))
      const shownWord = words[share < 0.5 ? first : first + 1] ?? words[first]

      for (const part of parts) {
        const t = ease(clamp((broken - part.delay) / (1 - 0.25)))
        const { position, rotation, quaternion } = part.object
        position.copy(part.home).addScaledVector(part.away, t)
        rotation.set(part.spin.x * t, part.spin.y * t, part.spin.z * t)
        if (!gather) continue

        const index = order.get(part.object)
        const from = index === undefined ? undefined : words[first]?.slots[index]
        const to = index === undefined ? undefined : (words[first + 1] ?? words[first])?.slots[index]
        // Everything not spelling falls away behind the titles.
        const place = (slot: Slot | undefined, target: THREE.Vector3) =>
          slot
            ? board.worldToLocal(target.set(slot.x, 0.6 + slot.y * Math.cos(FACING), -slot.y * Math.sin(FACING)))
            : target.set(position.x, position.y - 45, position.z - 8)

        place(from, start)
        place(to, goal).lerpVectors(start, goal, share)
        if (index !== undefined && (from || to)) goal.z += Math.sin(share * Math.PI) * (2 + noise(index) * 2)
        position.lerp(goal, gather)

        if (share < 0.5 ? from : to) {
          facing.copy(board.quaternion).invert().multiply(face)
          flip.setFromAxisAngle(across, share * Math.PI * 2)
          quaternion.slerp(facing.premultiply(flip), gather)
        }
      }
      for (const { mesh, standIns } of batches.values()) {
        standIns.forEach((object, i) => {
          object.updateMatrix()
          mesh!.setMatrixAt(i, object.matrix)
        })
        mesh!.instanceMatrix.needsUpdate = true
      }
      for (const { cap, print, printed } of spellers) {
        const slot = shownWord?.slots[order.get(cap)!]
        print.material = gather > 0.5 && slot ? glyph(slot.letter) : printed
      }

      // Pull back far enough for the width, further as the parts spread, then fit the widest title.
      const half = Math.tan((camera.fov * Math.PI) / 360)
      const wide = Math.max(...words.map((word) => word.width))
      const tall = Math.max(...words.map((word) => word.height))
      const distance = mix(
        Math.max((9.4 + broken * 1.5) / (half * camera.aspect), (6.1 + broken * 2.4) / half),
        Math.max((wide / 2 + 0.8) / (half * camera.aspect), (tall / 2 + 1.2) / half),
        gather,
      )
      const elevation = mix(0.75 - broken * 0.35, FACING, gather)
      camera.position.set(0, Math.sin(elevation) * distance, Math.cos(elevation) * distance)
      camera.lookAt(0, 0.6, 0)
      renderer.render(scene, camera)
    },
    dispose() {
      owned.forEach((item) => item.dispose())
      renderer.dispose()
    },
  }
}
