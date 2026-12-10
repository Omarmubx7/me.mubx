'use client'

import { gsap, useScrollStory } from '@/hooks/useScrollStory'
import { wallOpensOnto } from './wallState'

/* Two dates, set as type. When the real certificates turn up, give each year
   an `image` and it falls instead. */
const years: { year: string; image?: string }[] = [{ year: '2016' }, { year: '2017' }]

export default function SeventhGrade() {
  const ref = useScrollStory((root) => {
    wallOpensOnto(root, 'seventh')
    const sheets = gsap.utils.toArray<HTMLElement>('.sheet', root)
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top -55%', end: 'bottom bottom', scrub: true },
    })
    const fall = (el: HTMLElement, at: number, turn: number, from: number) =>
      tl
        .fromTo(el, { yPercent: -260, rotation: from }, { yPercent: 0, rotation: turn, ease: 'bounce.out', duration: 1.2 }, at)
    tl.from('.yr', { yPercent: 30, scale: 0.86, duration: 0.8, ease: 'power2.out' }, 0)
    fall(sheets[0], 0.3, -7, 38)
    tl.to('.yr-in', { yPercent: -50, duration: 0.5, ease: 'power2.inOut' }, 1.7)
    tl.to('.say-a', { opacity: 0, y: -20, duration: 0.25 }, 1.7)
    tl.fromTo('.say-b', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 1.95)
    fall(sheets[1], 1.9, 6, -44)
    tl.to({}, { duration: 0.5 })
  })

  return (
    <section ref={ref} id="about" className="seventh">
      <div className="stage">
        <h2 className="yr">
          <span className="sr-only">2016 and 2017: seventh grade</span>
          <span className="yr-in" aria-hidden="true">
            <span>2016</span>
            <span>2017</span>
          </span>
        </h2>
        <div className="sheets">
          {years.map((y) => (
            <div className="sheet" key={y.year}>
              <span>Hour of Code</span>
              <b>{y.year}</b>
            </div>
          ))}
        </div>
        <div className="say">
          <p className="say-a">Seventh grade. I did the Hour of Code, and that’s when I started coding.</p>
          <p className="say-b">A year later I came back and did it again.</p>
        </div>
      </div>
    </section>
  )
}
