import {
  BufferAttribute, CanvasTexture, DirectionalLight, DoubleSide, Group, HemisphereLight, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, Raycaster, Scene, SRGBColorSpace, Vector2, WebGLRenderer,
} from 'three'
import { stillMoment } from '@/hooks/useScrollStory'

/*
 * "If you know, you know": paper notes that fly at the wall and slap onto it,
 * one at a time as you scroll. Each is a real sheet with a curled corner and
 * tape; the cursor lifts the corner of the one it's over. They sit exactly
 * where the page lays out its own notes, so the layout stays the page's.
 */

export interface NoteItem {
  text: string
  tone: string
}

export interface NotesScene {
  setProgress(p: number): void
  setPointer(x: number, y: number): void
  render(dtMs: number): void
  resize(): void
  dispose(): void
}

const TONES: Record<string, { bg: string; ink: string }> = {
  gold: { bg: '#e8b54a', ink: '#141112' },
  green: { bg: '#1f6b3a', ink: '#ffffff' },
  paper: { bg: '#fbf8f3', ink: '#141112' },
  red: { bg: '#dc0d31', ink: '#ffffff' },
  yellow: { bg: '#ffe45c', ink: '#141112' },
  pink: { bg: '#ffb7c5', ink: '#141112' },
}
const TILT = [-4, 3, -2, 5, -6, 2, -3, 4, -1]

const FOV = 30
const CAM_Z = 20
const VIEW_H = 2 * CAM_Z * Math.tan((FOV * Math.PI) / 360)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a))

function paper(item: NoteItem, wPx: number, hPx: number) {
  const s = 2
  const c = document.createElement('canvas')
  c.width = Math.round(wPx * s)
  c.height = Math.round(hPx * s)
  const g = c.getContext('2d')!
  const tone = TONES[item.tone] ?? TONES.paper
  g.fillStyle = tone.bg
  g.fillRect(0, 0, c.width, c.height)
  // A little paper grain and a darker band where the glue is.
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(0,0,0,${Math.random() * 0.035})`
    g.fillRect(Math.random() * c.width, Math.random() * c.height, 2, 2)
  }
  const glue = g.createLinearGradient(0, 0, 0, c.height * 0.18)
  glue.addColorStop(0, 'rgba(0,0,0,.08)')
  glue.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = glue
  g.fillRect(0, 0, c.width, c.height * 0.18)

  const pad = Math.min(c.width, c.height) * 0.11
  const maxW = c.width - pad * 2
  let size = c.height * 0.3
  let lines: string[] = []
  for (; size > 10; size *= 0.92) {
    g.font = `800 ${size}px "Mona Sans", sans-serif`
    lines = []
    let line = ''
    for (const word of item.text.split(' ')) {
      const t = line ? `${line} ${word}` : word
      if (g.measureText(t).width > maxW && line) {
        lines.push(line)
        line = word
      } else line = t
    }
    lines.push(line)
    if (lines.length * size * 1.12 < c.height - pad * 2.2) break
  }
  g.fillStyle = tone.ink
  g.textBaseline = 'top'
  lines.forEach((l, i) => g.fillText(l, pad, pad * 1.3 + i * size * 1.12))
  return c
}

function shadowCanvas() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  g.filter = 'blur(14px)'
  g.fillStyle = 'rgba(40,20,10,.55)'
  g.fillRect(26, 26, 76, 76)
  return c
}

export async function createNotes(cv: HTMLCanvasElement, els: HTMLElement[], items: NoteItem[], low: boolean): Promise<NotesScene> {
  await document.fonts.load('800 40px "Mona Sans"').catch(() => null)
  const renderer = new WebGLRenderer({ canvas: cv, antialias: true, alpha: true })
  renderer.setClearColor(0x000000, 0)
  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 80)
  camera.position.set(0, 0, CAM_Z)
  scene.add(new HemisphereLight('#fffaf4', '#8a7a6a', 2.1))
  const key = new DirectionalLight('#ffffff', 1.3)
  key.position.set(-4, 6, 10)
  scene.add(key)

  const trash: { dispose(): void }[] = []
  const keep = <T extends { dispose(): void }>(d: T) => {
    trash.push(d)
    return d
  }
  const shade = keep(new CanvasTexture(shadowCanvas()))
  const tapeMat = keep(new MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, roughness: 0.3, depthWrite: false }))

  type Note = {
    pivot: Group
    sheet: Mesh
    geo: PlaneGeometry
    base: Float32Array
    mat: MeshStandardMaterial
    shadow: Mesh
    shadowMat: MeshBasicMaterial
    w: number
    h: number
    x: number
    y: number
    tilt: number
    curl: number
    flap: number
    flapV: number
    hit: boolean
    t: number
  }
  const notes: Note[] = []
  const segs = low ? 6 : 12

  const px = (v: number) => (v / (cv.clientHeight || 1)) * VIEW_H
  const build = () => {
    notes.forEach((n) => {
      scene.remove(n.pivot, n.shadow)
      n.geo.dispose()
      n.mat.map?.dispose()
      n.mat.dispose()
      n.shadowMat.dispose()
    })
    notes.length = 0
    const cw = cv.clientWidth
    const ch = cv.clientHeight
    els.forEach((el, i) => {
      const wPx = el.offsetWidth
      const hPx = el.offsetHeight
      const w = px(wPx)
      const h = px(hPx)
      const map = new CanvasTexture(paper(items[i], wPx, hPx))
      map.colorSpace = SRGBColorSpace
      map.anisotropy = 8
      const mat = new MeshStandardMaterial({ map, roughness: 0.88, side: DoubleSide, transparent: true })
      // Pivot along the top edge, where the tape is.
      const geo = new PlaneGeometry(w, h, segs, segs)
      geo.translate(0, -h / 2, 0)
      const base = (geo.attributes.position.array as Float32Array).slice()
      const sheet = new Mesh(geo, mat)
      const tape = new Mesh(keep(new PlaneGeometry(w * 0.36, h * 0.13)), tapeMat)
      tape.position.set(0, 0, 0.012)
      tape.rotation.z = -0.05 + (i % 3) * 0.04
      const pivot = new Group()
      pivot.add(sheet, tape)
      const shadowMat = new MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false })
      const shadow = new Mesh(keep(new PlaneGeometry(w * 1.5, h * 1.5)), shadowMat)
      const x = px(el.offsetLeft + wPx / 2 - cw / 2)
      const y = -px(el.offsetTop - ch / 2)
      scene.add(shadow, pivot)
      notes.push({
        pivot, sheet, geo, base, mat, shadow, shadowMat, w, h, x, y,
        tilt: (TILT[i % TILT.length] * Math.PI) / 180, curl: 0.06, flap: 0, flapV: 0, hit: false, t: 0,
      })
    })
  }

  const bend = (n: Note) => {
    const a = n.geo.attributes.position as BufferAttribute
    const arr = a.array as Float32Array
    for (let v = 0; v < a.count; v++) {
      const x = n.base[v * 3]
      const y = n.base[v * 3 + 1]
      const down = -y / n.h // 0 at the tape, 1 at the bottom
      const across = x / n.w + 0.5 // 0 left, 1 right
      const lift = Math.max(0, down - 0.5) / 0.5
      const corner = 0.35 + 0.65 * across
      arr[v * 3 + 2] = n.curl * n.h * lift * lift * corner * 1.4 + 0.02 * Math.sin(down * 3)
    }
    a.needsUpdate = true
    n.geo.computeVertexNormals()
  }

  let want = 0
  let p = 0
  let hovered = -1
  const ray = new Raycaster()
  let pointer: Vector2 | null = null

  const render = (dtMs: number) => {
    const dt = Math.min(1 / 20, Math.max(0, dtMs / 1000))
    p += (want - p) * (1 - Math.exp(-dt * 12))
    if (pointer) {
      ray.setFromCamera(pointer, camera)
      const [hit] = ray.intersectObjects(notes.map((n) => n.sheet), false)
      hovered = hit ? notes.findIndex((n) => n.sheet === hit.object) : -1
    } else hovered = -1

    notes.forEach((n, i) => {
      const a = 0.08 + i * 0.085
      const t = range(p, a, a + 0.08)
      n.t = t
      // It speeds up towards the wall, like it's been thrown.
      const fly = (1 - t) * (1 - t)
      if (t >= 1 && !n.hit) {
        n.hit = true
        n.flapV += 4
      }
      if (t < 0.5) n.hit = false
      // A slapped note wobbles, then settles.
      n.flapV += (-160 * n.flap - 10 * n.flapV) * dt
      n.flap += n.flapV * dt
      const wantCurl = i === hovered ? 0.32 : 0.06
      const was = n.curl
      n.curl += (wantCurl - n.curl) * 0.15
      if (Math.abs(n.curl - was) > 1e-4 || n.t === 0) bend(n)

      n.pivot.visible = t > 0
      n.shadow.visible = t > 0
      n.mat.opacity = Math.min(1, t * 6)
      const z = fly * 3
      n.pivot.position.set(n.x, n.y + fly * 0.6, 0.02 + z)
      n.pivot.rotation.set(-fly * 0.35 + n.flap * 0.22, 0, n.tilt * (1 + fly * 1.5))
      // The shadow sharpens and closes in as the note reaches the wall.
      n.shadow.position.set(n.x + 0.08 + z * 0.12, n.y - n.h / 2 - 0.12 - z * 0.1, 0)
      n.shadow.rotation.z = n.tilt
      n.shadow.scale.setScalar(1 + z * 0.08)
      n.shadowMat.opacity = Math.min(1, t * 3) * (0.9 - z * 0.08)
    })
    renderer.render(scene, camera)
  }

  const resize = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, low ? 1 : 1.5))
    renderer.setSize(cv.clientWidth, cv.clientHeight, false)
    camera.aspect = (cv.clientWidth || 1) / (cv.clientHeight || 1)
    camera.updateProjectionMatrix()
    build()
    notes.forEach(bend)
  }
  resize()
  await renderer.compileAsync(scene, camera)
  await stillMoment(600)
  render(16)

  return {
    setProgress: (v) => {
      want = v
    },
    setPointer: (x, y) => {
      pointer = Number.isFinite(x) ? new Vector2(x, y) : null
    },
    render,
    resize,
    dispose: () => {
      notes.forEach((n) => {
        n.geo.dispose()
        n.mat.map?.dispose()
        n.mat.dispose()
        n.shadowMat.dispose()
      })
      trash.forEach((d) => d.dispose())
      renderer.dispose()
    },
  }
}
