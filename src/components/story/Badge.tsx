'use client'

import { mix, onProgress, range, smooth, useScrollStory } from '@/hooks/useScrollStory'

/* All photo coordinates are in pixels of the original 3024 × 4032 portrait. */
const IW = 3024
const IH = 4032
const WORD = { x: 1360, y: 3871, w: 184, tilt: 7.2 }
const STRIP = { w: 236, h: 128 }
const CROP = { x: 1150, y: 3400, w: 420, h: 632 }
/* Must match .cam in globals.css. */
const FX = 0.49
const FY = 0.12

export default function Badge() {
  const ref = useScrollStory((root) => {
    const q = <E extends HTMLElement>(s: string) => root.querySelector<E>(s)!
    const stage = q('.stage')
    const cams = [...root.querySelectorAll<HTMLElement>('.cam')]
    const photo = q<HTMLImageElement>('.photo')
    const cv = q<HTMLCanvasElement>('canvas')
    const g = cv.getContext('2d')!
    const flood = q('.flood')
    const word = q('.word')
    const said = q('.said')
    const names = q('.ar-name')
    const intro = q('.intro')
    const crop = new Image()
    crop.src = '/story/badge.webp'

    let w = 0
    let h = 0
    let wordW = 1
    const measure = () => {
      w = stage.clientWidth
      h = stage.clientHeight
      const dpr = Math.min(devicePixelRatio, 1.5)
      cv.width = w * dpr
      cv.height = h * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      word.style.transform = 'none'
      wordW = word.offsetWidth
    }

    const draw = (p: number) => {
      const s0 = Math.max(w / IW, h / IH)
      const s1 = Math.max(w / STRIP.w, h / STRIP.h) * 1.1
      const zoom = smooth(range(p, 0.1, 0.72))
      const s = s0 * Math.pow(s1 / s0, zoom)
      const pan = smooth(range(p, 0.02, 0.45))
      const ax = (w / 2 - (w - IW * s0) * FX) / s0
      const ay = (h / 2 - (h - IH * s0) * FY) / s0
      let cx = mix(ax, WORD.x, pan)
      let cy = mix(ay, WORD.y, pan)
      cx = Math.min(IW - w / 2 / s, Math.max(w / 2 / s, cx))
      cy = Math.min(IH - h / 2 / s, Math.max(h / 2 / s, cy))

      const L = (w - IW * s0) * FX
      const T = (h - IH * s0) * FY
      const deep = range(s / s0, 1.9, 2.3)
      for (const cam of cams) {
        cam.style.transform = `translate(${w / 2 - cx * s - L}px, ${h / 2 - cy * s - T}px) scale(${s / s0})`
        cam.style.visibility = deep === 1 ? 'hidden' : 'visible'
      }
      cv.style.opacity = String(deep)
      if (deep > 0 && photo.naturalWidth) {
        const k = photo.naturalWidth / IW
        const sx = cx - w / 2 / s
        const sy = cy - h / 2 / s
        g.drawImage(photo, sx * k, sy * k, (w / s) * k, (h / s) * k, 0, 0, w, h)
        if (crop.naturalWidth)
          g.drawImage(crop, (CROP.x - sx) * s, (CROP.y - sy) * s, CROP.w * s, CROP.h * s)
      }

      const out = range(p, 0.06, 0.26)
      names.style.transform = `translateY(${-out * 30}vh)`
      names.style.opacity = String(1 - out)
      intro.style.opacity = String(1 - range(p, 0.03, 0.14))
      intro.style.visibility = out > 0.6 ? 'hidden' : 'visible'

      // The real word hands over to a typeset one while the camera is still moving.
      const take = range(p, 0.58, 0.72)
      const fit = Math.min(WORD.w * s, w * 0.89) / wordW
      const px = w / 2 + (WORD.x - cx) * s * (1 - smooth(range(p, 0.6, 0.8)))
      const py = h / 2 + (WORD.y - cy) * s * (1 - smooth(range(p, 0.6, 0.8)))
      flood.style.opacity = String(take)
      const settle = smooth(range(p, 0.7, 0.8))
      flood.style.backgroundColor = `color-mix(in srgb, #1c58b4, #141112 ${settle * 100}%)`
      word.style.opacity = String(range(p, 0.6, 0.7))
      word.style.transform = `translate(${px - wordW / 2}px, ${py}px) translateY(-50%) rotate(${WORD.tilt * (1 - settle)}deg) scale(${fit})`
      const tell = range(p, 0.8, 0.88)
      said.style.opacity = String(tell)
      said.style.transform = `translateY(${(1 - tell) * 24}px)`
    }

    let p = 0
    measure()
    const st = onProgress(root, (v) => draw((p = v)))
    const resize = () => {
      measure()
      draw(p)
    }
    window.addEventListener('resize', resize)
    document.fonts?.ready.then(resize)
    photo.addEventListener('load', resize)
    return () => {
      st.kill()
      window.removeEventListener('resize', resize)
      photo.removeEventListener('load', resize)
    }
  })

  return (
    <section ref={ref} id="top" className="badge" aria-label="Omar Mubaidin">
      <div className="stage">
        <div className="cam">
          <picture>
            <source media="(max-width: 700px)" srcSet="/story/portrait-960.webp" />
            <img
              className="photo"
              src="/story/portrait-1600.webp"
              width={1600}
              height={2133}
              fetchPriority="high"
              alt="Omar Mubaidin, smiling in front of a red ribbed wall. His badge reads: Scientific Day, HTU, Omar Mubaidin, Participant."
            />
          </picture>
        </div>
        <p className="ar-name" aria-hidden="true" lang="ar" dir="rtl">
          <span>عمر</span>
          <span>مبيضين</span>
        </p>
        <div className="cam cam-cut" aria-hidden="true">
          <picture>
            <source media="(max-width: 700px)" srcSet="/story/cutout-960.webp" />
            <img src="/story/cutout-1600.webp" width={1600} height={899} fetchPriority="high" alt="" />
          </picture>
        </div>
        <canvas aria-hidden="true" />
        <div className="intro">
          <h1>
            Omar Mubaidin <span className="sr-only" lang="ar">عمر مبيضين</span>
          </h1>
          <p>Computer science student in Amman. Founder of MUBX.</p>
          <p className="cue">Look at the badge</p>
        </div>
        <div className="flood" aria-hidden="true" />
        <p className="word" aria-hidden="true">Participant</p>
        <p className="said">That’s the word on my badge. I’ve been one since seventh grade.</p>
      </div>
    </section>
  )
}
