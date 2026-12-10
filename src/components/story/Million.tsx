'use client'

import { gsap, isLowPower, mix, onProgress, range, smooth, useScrollStory, warmUp } from '@/hooks/useScrollStory'

/* A sunflower of dots. Dot 0 is red. The camera pulls back until every dot fits. */
const VERT = `#version 300 es
precision highp float; precision highp int;
uniform float gap, dpr, time, me; uniform vec2 half_;
out float glow; out float round_;
void main(){
  float r = sqrt(float(gl_VertexID)) * gap;
  float a = float(2654435769u * uint(gl_VertexID)) / 4294967296.0 * 6.283185307 + time * 0.02;
  vec2 p = vec2(cos(a), sin(a)) * r;
  gl_Position = vec4(p / half_, 0.0, 1.0);
  float size = clamp(gap * 0.32, 1.0, 16.0 * dpr);
  float wave = sin(r / (half_.x + half_.y) * 18.0 - time * 1.4);
  glow = 0.2 + 0.5 * smoothstep(0.2, 1.0, wave);
  round_ = step(2.5, size);
  if (me > 0.0) { gl_Position.xy = vec2(0.0); size = me; glow = 1.0; round_ = 1.0; }
  gl_PointSize = size;
}`
const FRAG = `#version 300 es
precision highp float;
in float glow; in float round_; out vec4 o; uniform float me;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (round_ > 0.5 && d > 0.5) discard;
  if (me > 0.0) {
    float ring = smoothstep(0.5, 0.46, d) * smoothstep(0.38, 0.42, d);
    float core = smoothstep(0.26, 0.23, d);
    float a = max(core, ring * 0.75);
    o = vec4(vec3(0.95, 0.07, 0.22) * a, a);
  } else o = vec4(vec3(glow), glow);
}`

function field(root: HTMLElement, cv: HTMLCanvasElement, progress: () => number) {
  const gl = cv.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true })
  if (!gl) return
  root.classList.add('has-gl')
  const prog = gl.createProgram()!
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    gl.attachShader(prog, s)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    root.classList.remove('has-gl')
    return
  }
  gl.useProgram(prog)
  gl.bindVertexArray(gl.createVertexArray())
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const u = (n: string) => gl.getUniformLocation(prog, n)
  const [uGap, uDpr, uTime, uMe, uHalf] = ['gap', 'dpr', 'time', 'me', 'half_'].map(u)

  let total = isLowPower() ? 260000 : 1000000
  const dpr = Math.min(devicePixelRatio, 1.5)
  let diag = 1
  const size = () => {
    cv.width = Math.round(cv.clientWidth * dpr)
    cv.height = Math.round(cv.clientHeight * dpr)
    diag = Math.hypot(cv.width, cv.height) / 2
    gl.viewport(0, 0, cv.width, cv.height)
    gl.uniform2f(uHalf, cv.width / 2, cv.height / 2)
    gl.uniform1f(uDpr, dpr)
  }
  size()
  window.addEventListener('resize', size)

  let shown = 0
  let visible = false
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
  io.observe(cv)
  let slow = 0
  const tick = (t: number, dt: number) => {
    if (!visible) return
    // Fewer dots if this machine can't keep up.
    slow = dt > 24 && dt < 200 ? slow + 1 : Math.max(0, slow - 0.25)
    if (slow > 12 && total > 250000) {
      total = Math.round(total / 2)
      slow = 0
    }
    shown += (progress() - shown) * 0.35
    const z = smooth(range(shown, 0.06, 0.82))
    // Gap between dots: from "only one fits on screen" to "all of them do".
    const far = (diag * 1.02) / Math.sqrt(total)
    const gap = diag * 1.1 * Math.pow(far / (diag * 1.1), z)
    const count = Math.min(total, Math.ceil((diag / gap) ** 2) + 1)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(uGap, gap)
    gl.uniform1f(uTime, t)
    gl.uniform1f(uMe, 0)
    gl.drawArrays(gl.POINTS, 1, Math.max(0, count - 1))
    gl.uniform1f(uMe, mix(150, 46, z) * dpr)
    gl.drawArrays(gl.POINTS, 0, 1)
  }
  gsap.ticker.add(tick)
  return () => {
    gsap.ticker.remove(tick)
    io.disconnect()
    window.removeEventListener('resize', size)
  }
}

export default function Million() {
  const ref = useScrollStory((root) => {
    const cv = root.querySelector('canvas')!
    const texts = gsap.utils.toArray<HTMLElement>('.ml', root)
    let p = 0
    const st = onProgress(root, (v) => {
      p = v
      texts.forEach((t, i) => {
        const [a, b] = [[0.02, 0.36], [0.42, 0.66], [0.74, 1.2]][i]
        const on = Math.min(range(v, a, a + 0.06), 1 - range(v, b, b + 0.05))
        t.style.opacity = String(on)
        t.style.transform = `translateY(${(1 - on) * 18}px)`
      })
    })

    let stop: void | (() => void)
    let begun = false
    const start = () => {
      if (begun) return
      begun = true
      stop = field(root, cv, () => p)
    }
    warmUp(start)
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        near.disconnect()
        start()
      },
      { rootMargin: '120% 0px' },
    )
    near.observe(root)
    return () => {
      st.kill()
      near.disconnect()
      begun = true
      stop?.()
    }
  })

  return (
    <section ref={ref} className="million">
      <div className="stage">
        <canvas aria-hidden="true" />
        <div className="ml ml-a">
          <h2>This is me.</h2>
        </div>
        <p className="ml ml-b">Then I joined One Million Arab Coders.</p>
        <p className="ml ml-c">One of a million. I’m still the red one.</p>
      </div>
    </section>
  )
}
