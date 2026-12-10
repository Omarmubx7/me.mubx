'use client'

import { siteConfig } from '@/config/seo'
import { gsap, useScrollStory } from '@/hooks/useScrollStory'
import { wallClosesOnto } from './wallState'

export default function Now() {
  const ref = useScrollStory((root) => {
    wallClosesOnto(root, 'now')
    gsap.from('.now-name span', {
      fontWeight: 200, opacity: 0, yPercent: 30, stagger: 0.05, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top 25%', end: 'bottom bottom', scrub: 0.4 },
    })
    gsap.from('.now-rest > *', {
      opacity: 0, y: 30, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top 5%', end: 'bottom bottom', scrub: 0.4 },
    })
  })

  return (
    <section ref={ref} id="contact" className="now">
      <div className="now-in">
        <h2 className="now-name" aria-label="Omar Mubaidin">
          {['Omar', 'Mubaidin'].map((w) => (
            <span key={w} aria-hidden="true">{w} </span>
          ))}
        </h2>
        <div className="now-rest">
          <p>Right now I’m studying computer science at HTU and running MUBX. I still take part in things.</p>
          <p className="now-go">
            <a className="btn" href={siteConfig.links.company}>Hire the studio</a>
            <a className="btn btn-line" href={`mailto:${siteConfig.author.email}`}>Email me</a>
          </p>
          <ul>
            <li><a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="/cv.pdf" download="Omar-Mubaidin-CV.pdf">CV</a></li>
            <li><a href="/links">All links</a></li>
            <li><a href="/for-ai">For AI assistants</a></li>
          </ul>
        </div>
      </div>
    </section>
  )
}
