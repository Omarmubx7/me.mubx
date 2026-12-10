'use client'

import { galleryProjects, offlineProjects } from '@/lib/projects'
import { gsap, ScrollTrigger, useScrollStory } from '@/hooks/useScrollStory'
import { scrollToY } from './Shell'

export default function Gallery() {
  const ref = useScrollStory((root) => {
    const walk = root.querySelector<HTMLElement>('.walk')!
    const ribs = root.querySelector<HTMLElement>('.ribs')!
    const length = () => walk.scrollWidth - window.innerWidth
    const fit = () => {
      root.style.height = `${Math.round(length() + window.innerHeight)}px`
    }
    fit()
    ScrollTrigger.addEventListener('refreshInit', fit)

    const swing = gsap.quickTo('.frame', 'rotation', { duration: 0.9, ease: 'elastic.out(1, 0.45)' })
    const move = gsap.to(walk, {
      x: () => -length(),
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        invalidateOnRefresh: true,
        onUpdate: (s) => swing(gsap.utils.clamp(-5, 5, s.getVelocity() / -420)),
        onScrubComplete: () => swing(0),
      },
    })
    gsap.to(ribs, {
      x: '-12%',
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
    })

    // Tabbing along the wall walks along the wall.
    const focus = (e: FocusEvent) => {
      const piece = (e.target as HTMLElement).closest<HTMLElement>('.piece')
      const st = move.scrollTrigger
      if (!piece || !st || !(e.target as HTMLElement).matches(':focus-visible')) return
      root.querySelector('.stage')!.scrollLeft = 0
      const x = piece.offsetLeft + piece.offsetWidth / 2 - window.innerWidth / 2
      scrollToY(st.start + gsap.utils.clamp(0, length(), x))
    }
    root.addEventListener('focusin', focus)
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', fit)
      root.removeEventListener('focusin', focus)
      root.style.height = ''
    }
  })

  return (
    <section ref={ref} id="projects" className="gallery">
      <div className="stage">
        <div className="ribs" aria-hidden="true" />
        <div className="walk">
          <h2>Everything I’ve hung up so far.</h2>
          {galleryProjects.map((p) => (
            <article className="piece" key={p.slug}>
              <a className="frame" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}, open the live site in a new tab`}>
                <img src={p.image} width={1280} height={800} loading="lazy" decoding="async" alt={`${p.name} home page`} />
              </a>
              <div className="plaque">
                <h3>{p.name}</h3>
                <p>{p.line}</p>
              </div>
            </article>
          ))}
          <div className="gone">
            <h3>No longer online</h3>
            <p>I built these too. They’ve been taken down.</p>
            <ul>
              {offlineProjects.map((p) => (
                <li key={p.slug}>{p.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
