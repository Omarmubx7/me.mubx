'use client'

import { useEffect, useRef } from 'react'
import { gsap, isLowPower, motionOn, whenFree } from '@/hooks/useScrollStory'
import { wallCover } from './wallState'

/* The ribbed red wall from the portrait, as a pleated curtain. Each half keeps
   its arc length as it folds, so the pleats get deeper as they get narrower. */
const VERT = `#version 300 es
layout(location=0) in vec3 a; // u (0 outer edge, 1 inner edge), v, side
uniform float cover, aspect, pleats, sway;
out vec3 P; flat out float S;
void main(){
  S = a.z;
  float outer = aspect * 1.16;
  float k = mix(0.1, 1.0, cover);
  float p = outer * k / (2.0 * pleats);
  float l = outer / (2.0 * pleats) * 1.045;
  float amp = min(sqrt(max(l*l - p*p, 0.0)), 0.16);
  float tri = abs(fract(a.x * pleats) * 2.0 - 1.0) * 2.0 - 1.0;
  float rib = clamp(tri * 1.9, -1.0, 1.0);
  float x = outer + (1.0 - cover) * outer * 0.16 - a.x * outer * k;
  x += sin(a.y * 2.2 + a.x * 5.0) * sway * (1.0 - cover) * a.x;
  float z = rib * amp;
  P = vec3(x * a.z, a.y * 1.25, z);
  float d = 3.2 / (3.2 - z);
  gl_Position = vec4(P.x * d / aspect, P.y * d, -z * 0.5, 1.0);
}`
const FRAG = `#version 300 es
precision highp float;
in vec3 P; flat in float S; out vec4 o;
void main(){
  vec3 n = normalize(cross(dFdx(P), dFdy(P)));
  if (n.z < 0.0) n = -n;
  n.x *= -S; // light each half from the middle, so they match
  float lit = max(dot(n, normalize(vec3(-0.55, 0.22, 0.75))), 0.0);
  float spec = pow(max(dot(reflect(vec3(0.0,0.0,-1.0), n), normalize(vec3(-0.6,0.15,0.8))), 0.0), 10.0);
  vec3 c = mix(vec3(0.36,0.02,0.09), vec3(0.87,0.06,0.2), smoothstep(0.12, 0.98, lit));
  c += spec * vec3(0.22,0.1,0.1);
  c *= 0.9 + 0.1 * smoothstep(-1.2, 1.0, P.y);
  o = vec4(c, 1.0);
}`

function raise(cv: HTMLCanvasElement) {
    const gl = cv.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' })
    if (!gl) return

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    document.documentElement.classList.add('gl')

    const low = isLowPower()
    const pleats = window.innerWidth < 700 ? 7 : 14
    const cols = pleats * 16
    const verts: number[] = []
    for (const side of [-1, 1])
      for (let i = 0; i < cols; i++) {
        const a = i / cols
        const b = (i + 1) / cols
        for (let j = 0; j < 4; j++) {
          const y0 = (j / 4) * 2 - 1
          const y1 = ((j + 1) / 4) * 2 - 1
          verts.push(a, y0, side, b, y0, side, b, y1, side, a, y0, side, b, y1, side, a, y1, side)
        }
      }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0)
    gl.useProgram(prog)
    gl.enable(gl.DEPTH_TEST)
    const u = (n: string) => gl.getUniformLocation(prog, n)
    const uCover = u('cover')
    const uAspect = u('aspect')
    const uSway = u('sway')
    gl.uniform1f(u('pleats'), pleats)

    const size = () => {
      const dpr = Math.min(devicePixelRatio, low ? 1.25 : 1.75)
      cv.width = Math.round(cv.clientWidth * dpr)
      cv.height = Math.round(cv.clientHeight * dpr)
      gl.viewport(0, 0, cv.width, cv.height)
      gl.uniform1f(uAspect, cv.width / cv.height)
      drawn = -1
    }
    let now = wallCover()
    let drawn = -1
    cv.style.visibility = 'hidden'

    const tick = () => {
      const goal = wallCover()
      const gap = goal - now
      now = Math.abs(gap) < 0.0015 ? goal : now + gap * 0.22
      if (now === drawn) return
      drawn = now
      if (now <= 0.002) {
        cv.style.visibility = 'hidden'
        return
      }
      cv.style.visibility = 'visible'
      gl.uniform1f(uCover, now)
      gl.uniform1f(uSway, Math.max(-0.06, Math.min(0.06, gap * 0.6)))
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, verts.length / 3)
    }
    size()
    window.addEventListener('resize', size)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('resize', size)
      document.documentElement.classList.remove('gl')
    }
}

export default function Wall() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv || !motionOn()) return
    let down: void | (() => void)
    let gone = false
    // Nobody needs the wall until they move.
    const start = () =>
      whenFree(() => {
        if (!gone) down = raise(cv)
      })
    if (window.scrollY > 0) start()
    else window.addEventListener('scroll', start, { once: true, passive: true })
    return () => {
      gone = true
      window.removeEventListener('scroll', start)
      down?.()
    }
  }, [])

  return <canvas ref={ref} className="wall" aria-hidden="true" />
}
