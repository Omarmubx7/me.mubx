'use client'

import { gsap, isLowPower, onProgress, useScrollStory, warmUp } from '@/hooks/useScrollStory'

type Live = {
  setProgress(p: number): void
  setPointer(x: number, y: number): void
  render(dtMs: number): void
  resize(): void
  dispose(): void
}

/** Builds a chapter's 3D scene between scrolls, feeds it scroll and cursor, draws it while it's on screen. */
function live3D(root: HTMLElement, make: (cv: HTMLCanvasElement, low: boolean) => Promise<Live>) {
  const cv = root.querySelector<HTMLCanvasElement>('canvas.three')!
  let scene: Live | null = null
  let dead = false
  let seen = false
  let p = 0
  const st = onProgress(root, (v) => {
    p = v
    scene?.setProgress(v)
  })
  let begun = false
  const build = async () => {
    if (begun || dead) return
    begun = true
    try {
      const made = await make(cv, isLowPower())
      if (dead) return made.dispose()
      scene = made
      scene.setProgress(p)
      root.classList.add('is3d')
    } catch {
      // No 3D here. The pictures on the page tell the same story.
    }
  }
  warmUp(() => void build())
  const near = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return
      near.disconnect()
      build()
    },
    { rootMargin: '150% 0px' },
  )
  near.observe(root)
  const inView = new IntersectionObserver(([e]) => (seen = e.isIntersecting))
  inView.observe(cv)
  const tick = (_t: number, dt: number) => {
    if (seen) scene?.render(dt)
  }
  gsap.ticker.add(tick)
  const move = (e: PointerEvent) => {
    if (!scene || !seen) return
    const r = cv.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    if (x < 0 || x > 1 || y < 0 || y > 1) scene.setPointer(NaN, NaN)
    else scene.setPointer(x * 2 - 1, 1 - y * 2)
  }
  const leave = () => scene?.setPointer(NaN, NaN)
  const resize = () => scene?.resize()
  window.addEventListener('pointermove', move, { passive: true })
  document.addEventListener('pointerleave', leave)
  window.addEventListener('resize', resize)
  return () => {
    dead = true
    st.kill()
    near.disconnect()
    inView.disconnect()
    gsap.ticker.remove(tick)
    window.removeEventListener('pointermove', move)
    document.removeEventListener('pointerleave', leave)
    window.removeEventListener('resize', resize)
    scene?.dispose()
  }
}

const notes = [
  { text: 'We all hate the Glazers.', tone: 'gold', big: true },
  { text: 'Green and gold until they’re gone.', tone: 'green' },
  { text: 'Fergie time: it’s not over till Sir Alex says it is.', tone: 'paper' },
  { text: '20 times, 20 times Man United.', tone: 'red' },
  { text: 'Ole’s at the wheel.', tone: 'yellow' },
  { text: 'Zlatan doesn’t do auditions.', tone: 'paper' },
  { text: 'Next season is our season. Every season.', tone: 'yellow' },
  { text: 'Agüeroooo. We don’t talk about it.', tone: 'pink' },
  { text: 'Stretford End, forever.', tone: 'red' },
]
const tilt = [-4, 3, -2, 5, -6, 2, -3, 4, -1]

/* 1. Same year, another red */
function Red() {
  const ref = useScrollStory((root) => {
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true },
    })
    // Everything hangs from the top edge and settles, like a scarf held up.
    gsap.set(['.utd-crest', '.shirt'], { transformOrigin: '50% 0%' })
    const drop = (el: string, at: number) =>
      tl
        .fromTo(el, { y: '-110vh', rotation: 0 }, { y: 0, duration: 0.5, ease: 'power3.in' }, at)
        .to(el, { rotation: 4, duration: 0.14, ease: 'sine.out' }, at + 0.5)
        .to(el, { rotation: -2.5, duration: 0.16, ease: 'sine.inOut' }, at + 0.64)
        .to(el, { rotation: 1, duration: 0.14, ease: 'sine.inOut' }, at + 0.8)
        .to(el, { rotation: 0, duration: 0.12, ease: 'sine.out' }, at + 0.94)
    drop('.utd-crest', 0)
    tl.from('.utd-h', { yPercent: 40, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.1)
    drop('.shirt', 0.8)
    tl.to('.utd-a', { opacity: 0, y: -20, duration: 0.25 }, 0.8)
      .fromTo('.utd-b', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 1.0)
      // Back to where it started: green and gold.
      .to('.utd-heath', { opacity: 1, duration: 0.6 }, 2.1)
      .to('.utd-h', { opacity: 0, y: -40, duration: 0.4 }, 2.1)
      .to('.shirt', { y: '-110vh', duration: 0.45, ease: 'power2.in' }, 2.1)
      .to('.utd-crest', { scale: 0.75, duration: 0.6 }, 2.1)
      .to('.utd-b', { opacity: 0, y: -20, duration: 0.25 }, 2.1)
      .fromTo('.utd-c', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 2.35)
    // Two scarves, one from each side of the screen. They close in on each other as you scroll
    // until they cover it end to end: the club before the Glazers, whole again.
    tl.fromTo('.scarf-nh', { xPercent: -100 }, { xPercent: 0, duration: 0.9, ease: 'power2.in' }, 2.4)
      .fromTo('.scarf-utd', { xPercent: 100, top: '46svh' }, { xPercent: 0, top: '36svh', duration: 0.9, ease: 'power2.in' }, 2.7)
      .to('.utd-c', { opacity: 0, y: -20, duration: 0.25 }, 3.3)
      .fromTo('.utd-d', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 3.6)
      .to({}, { duration: 0.8 })
  })

  return (
    <section ref={ref} className="united" id="united">
      <div className="stage">
        <span className="utd-heath" aria-hidden="true" />
        <img className="utd-crest" src="/story/united/crest.svg" width={300} height={300} alt="Manchester United crest" />
        <h2 className="utd-h">Same year, another red.</h2>

        <img
          className="shirt"
          src="/story/united/kit-2017-18.webp"
          width={1400}
          height={1337}
          alt="Manchester United 2017/18 home shirt: adidas, Chevrolet on the front"
        />
        <img
          className="scarf scarf-nh"
          src="/story/united/scarf-newton-heath.webp"
          width={1967}
          height={232}
          alt="Newton Heath green and gold scarf"
        />
        <img
          className="scarf scarf-utd"
          src="/story/united/scarf-united.webp"
          width={1963}
          height={238}
          alt="Manchester United scarf"
        />

        <div className="say utd-say">
          <p className="utd-a">2017. The same year, I found another red: Manchester United.</p>
          <p className="utd-b">Zlatan Ibrahimović wore the 9. He was the first United player I loved.</p>
          <p className="utd-c">1878. Newton Heath, a railway team in green and gold. Renamed Manchester United in 1902.</p>
          <p className="utd-d">
            In 2005 the Glazers bought the club with borrowed money. Fans brought the green and gold back. It means
            the club before the Glazers.
          </p>
        </div>
      </div>
    </section>
  )
}

/* 2. If you know, you know */
function Notes() {
  const ref = useScrollStory((root) => {
    const all = gsap.utils.toArray<HTMLElement>('.note', root)
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true },
    })
    tl.from('.notes-h', { yPercent: 30, opacity: 0, duration: 0.4 }, 0)
    all.forEach((n, i) => {
      const r = tilt[i % tilt.length]
      tl.fromTo(
        n,
        { opacity: 0, scale: 1.7, rotation: r * 4, y: -40 },
        { opacity: 1, scale: 1, rotation: r, y: 0, duration: 0.35, ease: 'power4.in' },
        0.3 + i * 0.32,
      )
    })
    tl.to({}, { duration: 0.6 })
    // Paper notes, thrown at the wall in 3D, sitting where the page lays out its own.
    return live3D(root, async (cv, low) =>
      (await import('./notesScene')).createNotes(cv, all, notes, low),
    )
  })

  return (
    <section ref={ref} className="notes">
      <div className="stage">
        <canvas className="three" aria-hidden="true" />
        <h2 className="notes-h">If you know, you know.</h2>
        <ul className="board">
          {notes.map((n, i) => (
            <li
              key={n.text}
              className={`note note-${n.tone}${n.big ? ' note-big' : ''}`}
              style={{ '--r': `${tilt[i % tilt.length]}deg` } as React.CSSProperties}
            >
              {n.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 3. Take me home */
function Home() {
  const ref = useScrollStory((root) => {
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true },
    })
    tl.fromTo('.home-h', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 0)
      .fromTo('.home-sub', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4 }, 0.45)
      .fromTo('.home-note', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.85)
      .to({}, { duration: 0.6 })
  })

  return (
    <section ref={ref} className="home-chant" id="home">
      <div className="stage">
        <h2 className="home-h">Take me home.</h2>
        <p className="home-sub">Take Me Home, United Roads</p>
        <p className="home-note">Sung to Country Roads. I belong to Old Trafford.</p>
      </div>
    </section>
  )
}

export default function United() {
  return (
    <>
      <Red />
      <Home />
      <Notes />
    </>
  )
}
