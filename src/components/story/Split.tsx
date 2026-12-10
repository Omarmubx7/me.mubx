'use client'

import { gsap, useScrollStory } from '@/hooks/useScrollStory'

const left = [
  { tone: 'white', big: 'Student', small: 'One half of me.' },
  { tone: 'black', big: 'HTU', small: 'Al Hussein Technical University, Amman.' },
  { tone: 'red', big: 'Computer science', small: 'The degree I’m working on.' },
]
// Listed bottom to top: this half slides the other way.
const right = [
  { tone: 'black', big: 'Websites', small: 'For people who need one.' },
  { tone: 'white', big: 'MUBX', small: 'My web studio, started in 2024.' },
  { tone: 'red', big: 'Founder', small: 'The other half.' },
]

function Half({ side, items }: { side: string; items: typeof left }) {
  return (
    <div className={`half half-${side}`}>
      <ul className="track">
        {items.map((i) => (
          <li key={i.big} className={i.tone}>
            <b>{i.big}</b>
            <span>{i.small}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Split() {
  const ref = useScrollStory((root) => {
    const mm = gsap.matchMedia()
    const run = (axis: 'xPercent' | 'yPercent') => {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true },
      })
      tl.to({}, { duration: 0.35 })
      for (const step of [1, 2]) {
        tl.fromTo('.half-l .track', { [axis]: -100 * (step - 1) / 3 }, { [axis]: (-100 * step) / 3, immediateRender: false })
        tl.fromTo('.half-r .track', { [axis]: (-100 * (3 - step)) / 3 }, { [axis]: (-100 * (2 - step)) / 3, immediateRender: step === 1 }, '<')
        tl.to({}, { duration: 0.35 })
      }
      // In from opposite sides.
      const enter = { trigger: root, start: 'top bottom', end: 'top top', scrub: true }
      const other = axis === 'yPercent' ? 'xPercent' : 'yPercent'
      gsap.from('.half-l', { [other]: -40, ease: 'none', scrollTrigger: enter })
      gsap.from('.half-r', { [other]: 40, ease: 'none', scrollTrigger: enter })
    }
    mm.add('(min-width: 701px)', () => run('yPercent'))
    mm.add('(max-width: 700px)', () => run('xPercent'))
    return () => mm.revert()
  })

  return (
    <section ref={ref} className="split">
      <div className="stage">
        <h2 className="sr-only">Student and founder</h2>
        <Half side="l" items={left} />
        <Half side="r" items={right} />
      </div>
    </section>
  )
}
