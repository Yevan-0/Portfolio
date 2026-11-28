import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// A mirrorless camera built from primitives, so there is no model file to download.
// The lens points along +z.

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const ease = (value: number) => value * value * (3 - 2 * value)
const mix = (from: number, to: number, share: number) => from + (to - from) * share

// Deterministic scatter, so the camera falls apart the same way every time.
const noise = (n: number) => {
  const x = Math.sin(n * 91.7) * 43758.5453
  return x - Math.floor(x) - 0.5
}

type Triple = [number, number, number]
type Part = { object: THREE.Object3D; home: THREE.Vector3; away: THREE.Vector3; spin: THREE.Euler }

const lights = () => {
  const key = new THREE.DirectionalLight(0xffffff, 2.6)
  key.position.set(-6, 8, 10)
  const rim = new THREE.DirectionalLight(0xd8a25a, 2.8)
  rim.position.set(10, 3, -6)
  return [new THREE.HemisphereLight(0xfff4e0, 0x1a1830, 1.9), key, rim]
}

export function createCamera(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new THREE.Scene()
  const view = new THREE.PerspectiveCamera(30, 1, 0.1, 200)
  const rig = new THREE.Group()
  scene.add(rig, ...lights())

  const owned: { dispose: () => void }[] = []
  const keep = <T extends { dispose: () => void }>(item: T) => {
    owned.push(item)
    return item
  }
  const material = (color: number, roughness = 0.55, metalness = 0.15, extra: THREE.MeshStandardMaterialParameters = {}) =>
    keep(new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }))

  const shell = material(0x2b2b30, 0.6, 0.25)
  const leather = material(0x17171a, 0.9, 0.05)
  const steel = material(0xb9b7b0, 0.3, 0.65)
  const gunmetal = material(0x4a4b52, 0.35, 0.65)
  const red = material(0xc4483a, 0.4, 0.2)
  const brass = material(0xc9a45c, 0.3, 0.7)
  const circuit = material(0x1f4a38, 0.6, 0.2)
  const sensor = material(0x4c2f7a, 0.15, 0.7)
  const screen = material(0x0d1a2e, 0.08, 0.5)
  const glass = material(0x6f9fd8, 0.05, 0.6, { transparent: true, opacity: 0.5, depthWrite: false })
  const blade = material(0x3a3a42, 0.35, 0.6, { side: THREE.DoubleSide })

  const box = (width: number, height: number, depth: number, surface: THREE.Material, radius = 0.08) =>
    new THREE.Mesh(keep(new RoundedBoxGeometry(width, height, depth, 3, Math.min(radius, width / 2, height / 2, depth / 2))), surface)
  const at = <T extends THREE.Object3D>(object: T, x: number, y: number, z: number) => {
    object.position.set(x, y, z)
    return object
  }
  const group = (...children: THREE.Object3D[]) => new THREE.Group().add(...children)
  /** A cylinder whose axis points along z (towards the lens) or y (up). */
  const drum = (radius: number, length: number, surface: THREE.Material, axis: 'y' | 'z' = 'z') => {
    const shape = keep(new THREE.CylinderGeometry(radius, radius, length, 48))
    if (axis === 'z') shape.rotateX(Math.PI / 2)
    return new THREE.Mesh(shape, surface)
  }
  /** A flat ring with depth, optionally with raised ribs around the outside. */
  const ring = (outer: number, inner: number, depth: number, surface: THREE.Material, ribs = 0) => {
    const face = new THREE.Shape().absarc(0, 0, outer, 0, Math.PI * 2, false)
    face.holes.push(new THREE.Path().absarc(0, 0, inner, 0, Math.PI * 2, true))
    const band = new THREE.ExtrudeGeometry(face, { depth, bevelEnabled: false, curveSegments: 48 })
    band.translate(0, 0, -depth / 2)
    const pieces: THREE.BufferGeometry[] = [band]
    for (let i = 0; i < ribs; i++) {
      const angle = (i / ribs) * Math.PI * 2
      const rib = new THREE.BoxGeometry(0.06, 0.07, depth * 0.9).toNonIndexed()
      rib.rotateZ(angle - Math.PI / 2).translate(Math.cos(angle) * outer, Math.sin(angle) * outer, 0)
      pieces.push(rib)
    }
    const merged = keep(mergeGeometries(pieces))
    pieces.forEach((piece) => piece.dispose())
    return new THREE.Mesh(merged, surface)
  }
  const element = (radius: number, bulge: number) => {
    const shape = keep(new THREE.SphereGeometry(radius, 48, 24))
    shape.scale(1, 1, bulge)
    return group(new THREE.Mesh(shape, glass), ring(radius + 0.09, radius - 0.02, 0.07, gunmetal))
  }

  const parts: Part[] = []
  const add = (object: THREE.Object3D, home: Triple, away: Triple, spin: Triple = [0, 0, 0]) => {
    object.position.set(...home)
    rig.add(object)
    parts.push({ object, home: object.position.clone(), away: new THREE.Vector3(...away), spin: new THREE.Euler(...spin) })
    return object
  }

  // Body, grip and back.
  add(group(box(5.8, 3.2, 1.3, shell, 0.28), at(box(5.82, 2.2, 1.32, leather, 0.1), 0, -0.2, 0)), [0, 0, 0], [0, 0, -2.6])
  add(box(1.35, 3.1, 0.8, leather, 0.35), [-2.2, -0.05, 0.85], [-3.2, -0.4, -1], [0, -0.7, 0.2])
  add(group(box(3.5, 2.3, 0.12, gunmetal), at(box(3.2, 2, 0.06, screen), 0, 0, -0.08)), [0.4, -0.15, -0.74], [1.6, -1.6, -5.2], [0.35, 0.4, 0])
  add(box(0.9, 1.7, 0.7, gunmetal, 0.12), [-2.15, -0.5, 0], [-1.4, -4.2, -1.5], [0.5, 0, 0.6])

  // Top plate, viewfinder and controls.
  add(box(5.7, 0.42, 1.26, steel, 0.14), [0, 1.74, 0], [0, 1.7, -1.8], [-0.2, 0, 0])
  const finder = group(box(1.7, 0.85, 1.3, shell, 0.22), at(box(0.9, 0.55, 0.3, leather), 0, 0, -0.74), at(box(0.7, 0.12, 0.6, steel, 0.03), 0, 0.48, 0))
  add(finder, [0, 2.35, 0], [0, 3.3, -1], [-0.5, 0.3, 0])
  const shutter = group(drum(0.42, 0.14, gunmetal, 'y'), at(drum(0.28, 0.22, steel, 'y'), 0, 0.12, 0), at(drum(0.16, 0.06, red, 'y'), 0, 0.25, 0))
  add(shutter, [-2.15, 2.06, 0.1], [-1.8, 3, 1.2], [0.4, 0, 0.6])
  const dialRing = ring(0.58, 0.12, 0.34, steel, 40)
  dialRing.rotation.x = Math.PI / 2
  const dial = group(dialRing, at(drum(0.46, 0.38, gunmetal, 'y'), 0, 0, 0), at(box(0.06, 0.04, 0.3, red, 0.01), 0, 0.21, -0.2))
  add(dial, [1.9, 2.14, 0], [2.4, 3, 0], [0.9, 0, -0.5])

  // Electronics inside.
  const board = group(box(3.6, 2.4, 0.1, circuit, 0.03))
  const chip = keep(new THREE.BoxGeometry(0.3, 0.22, 0.08))
  for (let i = 0; i < 24; i++) board.add(at(new THREE.Mesh(chip, i % 3 ? leather : brass), noise(i) * 3.1, noise(i + 40) * 2, 0.08))
  add(board, [0.3, -0.1, -0.35], [3.4, -0.6, -2.4], [0.2, -0.5, 0.3])
  const chipset = group(box(1.9, 1.45, 0.16, gunmetal), at(box(1.5, 1.05, 0.06, sensor, 0.02), 0, 0, 0.1))
  add(chipset, [0.35, -0.1, 0.1], [0, 0, 0.6])

  // The lens, spreading along its own axis.
  const LENS_X = 0.35
  const LENS_Y = -0.1
  add(ring(1.55, 1.12, 0.22, steel), [LENS_X, LENS_Y, 0.72], [0, 0, 1.4])
  add(element(0.86, 0.18), [LENS_X, LENS_Y, 0.95], [0, 0, 2.6])
  const iris = new THREE.Group()
  const leaf = new THREE.Shape()
  leaf.moveTo(0.34, 0)
  leaf.quadraticCurveTo(1.05, 0.05, 0.98, 0.72)
  leaf.quadraticCurveTo(0.55, 0.55, 0.34, 0)
  const leafShape = keep(new THREE.ShapeGeometry(leaf, 16))
  const leaves = Array.from({ length: 8 }, (_, i) => {
    const pivot = new THREE.Group()
    pivot.rotation.z = (i / 8) * Math.PI * 2
    const petal = at(new THREE.Mesh(leafShape, blade), 0, 0, i * 0.004)
    pivot.add(petal)
    iris.add(pivot)
    return petal
  })
  iris.add(ring(1.2, 0.98, 0.08, gunmetal))
  add(iris, [LENS_X, LENS_Y, 1.2], [0, 0, 3.9])
  add(ring(1.4, 1.22, 0.9, shell), [LENS_X, LENS_Y, 1.3], [0, 0, 5.1])
  add(element(1.02, 0.22), [LENS_X, LENS_Y, 1.55], [0, 0, 6.2])
  add(ring(1.47, 1.3, 0.62, leather, 72), [LENS_X, LENS_Y, 1.95], [0, 0, 7.2], [0, 0, 1.2])
  const front = group(element(1.1, 0.26), ring(1.42, 1.18, 0.3, gunmetal), at(ring(1.28, 1.2, 0.06, red), 0, 0, 0.17))
  add(front, [LENS_X, LENS_Y, 2.4], [0, 0, 8.4])

  // Screws.
  const screw = keep(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 16).rotateX(Math.PI / 2))
  ;([[-2.5, 1.3], [2.6, 1.3], [-2.5, -1.35], [2.6, -1.35], [1.9, 0.9], [-1.25, 0.9]] as const).forEach(([x, y], i) => {
    add(new THREE.Mesh(screw, brass), [x, y, 0.66], [x * 0.9, y * 1.1, 2 + noise(i) * 3], [noise(i) * 6, noise(i + 9) * 6, 0])
  })

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    renderer.setSize(width, height, false)
    view.aspect = width / height
    view.updateProjectionMatrix()
  }

  return {
    /** Prepares the shaders without blocking the page, where the browser can. */
    compile: () => renderer.compileAsync(scene, view),
    resize,
    /**
     * `broken` runs from 0 (assembled) to 1 (exploded); `leave` from 0 to 1 as the parts drop
     * away towards the gallery. `tilt` is the pointer, each axis -1 to 1.
     */
    render(broken: number, leave: number, tilt: { x: number; y: number }, time: number) {
      rig.rotation.y = -0.45 - broken * 0.7 + tilt.x * 0.15
      rig.rotation.x = tilt.y * 0.08
      rig.position.y = Math.sin(time / 1400) * 0.1 * (1 - broken)
      // The middle of the exploded train stays in the middle of the screen.
      const centre = new THREE.Vector3(0, 0.3, mix(0.7, 2.6, broken)).applyEuler(rig.rotation)
      parts.forEach((part, i) => {
        const t = ease(clamp((broken - (i % 5) * 0.03) / 0.88))
        const drop = ease(clamp((leave - (i % 7) * 0.05) / 0.7))
        part.object.position.copy(part.home).addScaledVector(part.away, t)
        part.object.position.x += noise(i) * 9 * drop
        part.object.position.y -= (14 + noise(i + 3) * 6) * drop
        part.object.rotation.set(part.spin.x * t + noise(i + 5) * 3 * drop, part.spin.y * t, part.spin.z * t + noise(i + 7) * 3 * drop)
      })
      // The aperture opens as the lens comes apart.
      leaves.forEach((petal) => (petal.rotation.z = broken * 0.55))

      const half = Math.tan((view.fov * Math.PI) / 360)
      const distance = Math.max(mix(4.2, 8.4, broken) / (half * view.aspect), mix(4.5, 8.8, broken) / half)
      view.position.set(centre.x, centre.y + distance * 0.22, centre.z + distance)
      view.lookAt(centre.x, centre.y + 0.2, centre.z)
      renderer.render(scene, view)
    },
    dispose() {
      owned.forEach((item) => item.dispose())
      renderer.dispose()
    },
  }
}
