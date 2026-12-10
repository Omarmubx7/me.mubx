'use client'

import { campusProjects } from '@/lib/projects'
import { gsap, useScrollStory } from '@/hooks/useScrollStory'
import { wallOpensOnto } from './wallState'

export default function Campus() {
  const ref = useScrollStory((root) => {
    wallOpensOnto(root, 'campus')
    const slabs = gsap.utils.toArray<HTMLElement>('.slab', root)
    slabs.forEach((slab, i) => {
      const next = slabs[i + 1]
      const shot = slab.querySelector('.shot')
      gsap.fromTo(shot, { yPercent: 18, rotation: i % 2 ? -5 : 5 }, {
        yPercent: 0, rotation: 0, ease: 'none',
        scrollTrigger: { trigger: slab, start: 'top bottom', end: 'top top', scrub: true },
      })
      if (next)
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
          })
          .to(slab.querySelector('.slab-in'), { scale: 0.86, rotationX: 9, yPercent: -7, transformOrigin: '50% 0%' }, 0)
          .fromTo(slab.querySelector('.dim'), { opacity: 0 }, { opacity: 0.55 }, 0)
    })
  })

  return (
    <section ref={ref} className="campus">
      <div className="campus-head">
        <h2>Then I built things for the people sitting next to me.</h2>
      </div>
      {campusProjects.map((p) => (
        <article className="slab" key={p.slug}>
          <div className="slab-in">
            <div className="slab-text">
              <h3>{p.name}</h3>
              <p>{p.line}</p>
              <a className="go" href={p.url} target="_blank" rel="noopener noreferrer">
                Open {p.name}<span className="sr-only"> (new tab)</span>
              </a>
            </div>
            <img className="shot" src={p.image} width={1280} height={800} loading="lazy" decoding="async" alt={`${p.name} home screen`} />
            <span className="dim" aria-hidden="true" />
          </div>
        </article>
      ))}
    </section>
  )
}
