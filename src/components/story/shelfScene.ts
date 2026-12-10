import {
  BoxGeometry, BufferAttribute, CanvasTexture, Color, DirectionalLight, Group, HemisphereLight, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, Raycaster, Scene, SRGBColorSpace, Vector2, WebGLRenderer,
} from 'three'
import type { Book } from '@/data/stack'
import { stillMoment } from '@/hooks/useScrollStory'

const PAPER = '#f4efea'
const INK = '#1b1718'
const DEPTH = 1.7

export interface Shelf {
  /** 0–1 along the shelf. */
  setProgress(p: number): void
  /** Pull one book out, or none with -1. */
  setActive(i: number): void
  /** The book under a point on the canvas, or -1. */
  hit(x: number, y: number): number
  /** The book nearest the middle of the view. */
  nearest(): number
  /** Where along the shelf to stand to see book i, 0–1. */
  at(i: number): number
  render(): void
  resize(): void
  dispose(): void
}

const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>((done) => {
    const im = new Image()
    im.onload = () => done(im)
    im.onerror = () => done(null)
    im.src = src
  })

function spineTexture(b: Book, t: number, hgt: number, logo: HTMLImageElement | null) {
  const u = 250
  const W = Math.round(t * u)
  const H = Math.round(hgt * u)
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d')!
  const ink = b.cover === 'ink'
  g.fillStyle = ink ? INK : PAPER
  g.fillRect(0, 0, W, H)
  // Bands, like a printed spine.
  g.fillStyle = '#dc0d31'
  g.fillRect(0, H * 0.035, W, 7)
  g.fillRect(0, H * 0.955, W, 7)
  if (logo) {
    const max = Math.min(W * 0.72, 130)
    const r = Math.min(max / logo.width, max / logo.height)
    const lw = logo.width * r
    const lh = logo.height * r
    g.drawImage(logo, (W - lw) / 2, H * 0.145 - lh / 2, lw, lh)
  }
  g.save()
  g.translate(W / 2, H * 0.27)
  g.rotate(Math.PI / 2)
  g.fillStyle = ink ? PAPER : INK
  g.textBaseline = 'middle'
  g.font = `800 ${Math.min(W * 0.52, 78)}px "Mona Sans", sans-serif`
  g.letterSpacing = '-2px'
  g.fillText(b.name, 0, 2, H * 0.55)
  g.restore()
  const n = b.projects.length
  if (n) {
    g.fillStyle = ink ? PAPER : INK
    g.font = `500 ${Math.min(40, W * 0.4)}px "Mona Sans", sans-serif`
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(String(n), W / 2, H * 0.905)
  }
  // Soft edges so the spine reads as round.
  const sh = g.createLinearGradient(0, 0, W, 0)
  sh.addColorStop(0, 'rgba(0,0,0,.34)')
  sh.addColorStop(0.16, 'rgba(0,0,0,0)')
  sh.addColorStop(0.3, ink ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.35)')
  sh.addColorStop(0.5, 'rgba(255,255,255,0)')
  sh.addColorStop(0.82, 'rgba(0,0,0,0)')
  sh.addColorStop(1, 'rgba(0,0,0,.4)')
  g.fillStyle = sh
  g.fillRect(0, 0, W, H)
  const tex = new CanvasTexture(c)
  tex.colorSpace = SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

/** A ribbed sheet, the wall from the portrait. */
function ribbed(w: number, h: number, ribs: number) {
  const seg = ribs * 8
  const geo = new PlaneGeometry(w, h, seg, 1)
  const pos = geo.attributes.position as BufferAttribute
  for (let i = 0; i < pos.count; i++) {
    const f = ((i % (seg + 1)) / 8) % 1
    const tri = Math.abs(f * 2 - 1) * 2 - 1
    pos.setZ(i, Math.max(-1, Math.min(1, tri * 2.2)) * 0.07)
  }
  const flat = geo.toNonIndexed()
  flat.computeVertexNormals()
  geo.dispose()
  return flat
}

export async function createShelf(cv: HTMLCanvasElement, books: Book[], low: boolean, hurry: () => boolean): Promise<Shelf> {
  const [logos] = await Promise.all([
    Promise.all(books.map((b) => loadImage(b.logo))),
    document.fonts.load('800 40px "Mona Sans"').catch(() => null),
  ])
  const renderer = new WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' })
  renderer.shadowMap.enabled = !low
  renderer.shadowMap.type = PCFSoftShadowMap
  const scene = new Scene()
  scene.background = new Color('#b50c2b')
  const camera = new PerspectiveCamera(30, 1, 0.1, 60)
  scene.add(new HemisphereLight('#fff4f0', '#5a0a1a', 1.7))
  const sun = new DirectionalLight('#fff', 2.3)
  sun.castShadow = !low
  sun.shadow.mapSize.set(2048, 1024)
  sun.shadow.radius = 5
  sun.shadow.bias = -0.0006
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 5, bottom: -5, near: 1, far: 20 })
  sun.shadow.camera.updateProjectionMatrix()
  scene.add(sun, sun.target)

  const gap = 0.035
  const bodies: { g: Group; x: number; pull: number; drop: number }[] = []
  const meshes: Mesh[] = []
  const trash: { dispose(): void }[] = []
  const keep = <T extends { dispose(): void }>(d: T) => {
    trash.push(d)
    return d
  }
  const pages = keep(new MeshStandardMaterial({ color: '#e7ddd0', roughness: 1 }))
  const covers = {
    paper: keep(new MeshStandardMaterial({ color: '#e4dcd5', roughness: 0.75 })),
    ink: keep(new MeshStandardMaterial({ color: '#131011', roughness: 0.55 })),
  }
  let x = 0
  for (const [i, b] of books.entries()) {
    // One book at a time, between scrolls, so building the shelf never stalls the page.
    if (hurry()) await new Promise(requestAnimationFrame)
    else await stillMoment(600)
    const t = Math.min(1.1, 0.36 + b.projects.length * 0.058)
    const h = 2.35 + (((i * 7) % 5) - 2) * 0.07
    const geo = keep(new BoxGeometry(t, h, DEPTH, 8, 1, 1))
    const pos = geo.attributes.position as BufferAttribute
    for (let k = 0; k < pos.count; k++)
      if (pos.getZ(k) > 0) pos.setZ(k, DEPTH / 2 + 0.07 * (1 - (pos.getX(k) / (t / 2)) ** 2))
    const map = keep(spineTexture(b, t, h, logos[i]))
    renderer.initTexture(map)
    const spine = keep(new MeshStandardMaterial({ map, roughness: 0.62 }))
    const m = new Mesh(geo, [covers[b.cover], covers[b.cover], pages, pages, spine, pages])
    m.castShadow = m.receiveShadow = !low
    m.position.y = h / 2
    m.userData.i = i
    const g = new Group()
    g.add(m)
    scene.add(g)
    meshes.push(m)
    bodies.push({ g, x: x + t / 2, pull: 0, drop: 1 })
    x += t + gap
  }
  const length = x - gap

  const wall = new Mesh(
    keep(ribbed(length + 30, 14, Math.round((length + 30) / 0.62))),
    keep(new MeshStandardMaterial({ color: '#d80f33', roughness: 0.6 })),
  )
  wall.position.set(length / 2, 1.5, -1.15)
  wall.receiveShadow = !low
  const board = new Mesh(
    keep(new BoxGeometry(length + 30, 0.14, 2.5)),
    keep(new MeshStandardMaterial({ color: '#141112', roughness: 0.5 })),
  )
  board.position.set(length / 2, -0.07, 0.1)
  board.castShadow = board.receiveShadow = !low
  scene.add(wall, board)
  // A painted shadow where the real ones are switched off.
  if (low) {
    const sc = document.createElement('canvas')
    sc.width = 4
    sc.height = 64
    const sg = sc.getContext('2d')!
    const gr = sg.createLinearGradient(0, 0, 0, 64)
    gr.addColorStop(0, 'rgba(20,0,6,0)')
    gr.addColorStop(0.35, 'rgba(20,0,6,.5)')
    gr.addColorStop(1, 'rgba(20,0,6,.75)')
    sg.fillStyle = gr
    sg.fillRect(0, 0, 4, 64)
    const shade = new Mesh(
      keep(new PlaneGeometry(length + 0.6, 3)),
      keep(new MeshBasicMaterial({ map: keep(new CanvasTexture(sc)), transparent: true, depthWrite: false })),
    )
    shade.position.set(length / 2, 1.4, -1.0)
    scene.add(shade)
  }


  let progress = 0
  let shown = 0
  let active = -1
  let viewW = 6
  let dirty = true
  const from = () => Math.min(length / 2, viewW * 0.3)
  const span = () => Math.max(0.001, length - from() * 2)

  const resize = () => {
    const w = cv.clientWidth
    const h = cv.clientHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const tan = Math.tan((camera.fov * Math.PI) / 360)
    // Tall enough for the books and the words around them, wide enough for a few books.
    const viewH = Math.max(5.1, 3.1 / camera.aspect)
    camera.position.z = viewH / 2 / tan + DEPTH / 2
    camera.position.y = 1.95
    viewW = viewH * camera.aspect
    dirty = true
  }
  resize()
  await renderer.compileAsync(scene, camera)

  const ray = new Raycaster()
  const render = () => {
    const step = progress - shown
    shown += step * 0.25
    const cx = from() + shown * span()
    camera.position.x = cx
    camera.lookAt(cx, 1.5, 0)
    sun.position.set(cx - 3, 5.5, 6.5)
    sun.target.position.set(cx, 0.8, 0)
    let busy = Math.abs(step) > 1e-5
    bodies.forEach((b, i) => {
      // Books arrive from the front as the camera gets to them.
      const want = b.x < cx + viewW * 0.36 ? 0 : 1
      const dd = want - b.drop
      const dp = (i === active ? 1 : 0) - b.pull
      if (Math.abs(dd) > 0.001 || Math.abs(dp) > 0.001) busy = true
      b.drop += dd * 0.1
      b.pull += dp * 0.16
      const d = b.drop
      b.g.position.set(b.x + d * 0.7, d * 0.55, d * 4 + b.pull * 0.62)
      b.g.rotation.set(b.pull * 0.13 - d * 0.25, d * -0.7, 0)
      b.g.visible = d < 0.985
    })
    // Nothing moved, nothing to draw.
    if (busy || dirty) renderer.render(scene, camera)
    dirty = false
  }
  // The first draw is the slow one. Do it now, before anyone can see it.
  await stillMoment(600)
  render()

  return {
    setProgress: (p) => {
      progress = p
    },
    setActive: (i) => {
      active = i
    },
    hit: (px, py) => {
      ray.setFromCamera(new Vector2((px / cv.clientWidth) * 2 - 1, 1 - (py / cv.clientHeight) * 2), camera)
      const [first] = ray.intersectObjects(meshes, false)
      return first ? (first.object.userData.i as number) : -1
    },
    nearest: () => {
      const cx = from() + progress * span()
      let best = 0
      bodies.forEach((b, i) => {
        if (Math.abs(b.x - cx) < Math.abs(bodies[best].x - cx)) best = i
      })
      return best
    },
    at: (i) => Math.min(1, Math.max(0, (bodies[i].x - from()) / span())),
    render,
    resize,
    dispose: () => {
      trash.forEach((d) => d.dispose())
      renderer.dispose()
    },
  }
}
