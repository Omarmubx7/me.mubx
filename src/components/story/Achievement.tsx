'use client'

import { gsap, useScrollStory } from '@/hooks/useScrollStory'
import { wallOpensOnto } from './wallState'

export default function Achievement() {
  const ref = useScrollStory((root) => {
    wallOpensOnto(root, 'achievement')
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 10%', end: 'bottom bottom', scrub: true,
        // The word in the corner goes with it.
        onUpdate: (s) => document.documentElement.classList.toggle('struck', s.progress > 0.6),
      },
    })
    tl.from('.hang', { yPercent: -120, rotation: 16, duration: 1, ease: 'power2.out' }, 0)
      .to('.hang', { rotation: -6, duration: 0.5, ease: 'sine.inOut' }, 0.9)
      .to('.hang', { rotation: 3, duration: 0.4, ease: 'sine.inOut' }, 1.4)
      .to('.hang', { rotation: 0, duration: 0.3, ease: 'sine.inOut' }, 1.8)
      .from('.ach-a', { opacity: 0, y: 30, duration: 0.4 }, 0.7)
      .from('.cert-a', { xPercent: 130, rotation: 14, duration: 0.7, ease: 'power2.out' }, 0.8)
      .to('.ach-a', { opacity: 0, y: -30, duration: 0.3 }, 2)
      .fromTo('.strike', { clipPath: 'inset(-50% 100% -50% 0%)' }, { clipPath: 'inset(-50% 0% -50% 0%)', duration: 0.5 }, 2.2)
      .from('.cert-b', { xPercent: 140, rotation: -16, duration: 0.7, ease: 'power2.out' }, 2.3)
      .from('.ach-b', { opacity: 0, y: 30, duration: 0.4 }, 2.4)
      .fromTo('.ach-word', { xPercent: -12, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }, 2.4)
      .to({}, { duration: 0.4 })
  })

  return (
    <section ref={ref} className="achieve">
      <div className="stage">
        <div className="hang">
          <div className="strap" aria-hidden="true" />
          <div className="tag">
            <p className="tag-top">
              <span>Scientific Day</span>
              <span>HTU</span>
            </p>
            <p className="tag-name">Omar Mubaidin</p>
            <p className="tag-word">
              <s>Participant</s>
              <svg className="strike" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M1 12 C 20 4, 34 16, 52 9 S 84 5, 99 11" />
              </svg>
            </p>
          </div>
        </div>
        <div className="ach-text">
          <h2 className="ach-word">Achievement</h2>
          <div className="ach-lines">
            <p className="ach-a">
              September 2026, Jordan 2076. Ten years in, the first certificate still said <em>participation</em>.
            </p>
            <p className="ach-b">
              Then my team, chaitech, reached the MVP Development Stage of the hackathon. The second one says something else.
            </p>
          </div>
        </div>
        <div className="certs">
          <img className="cert cert-a" src="/story/cert-participation.webp" width={1400} height={989} loading="lazy" decoding="async" alt="Certificate of participation, Jordan 2076 Bootcamp, 27–29 September 2026, presented to Omar Mubaidin" />
          <img className="cert cert-b" src="/story/cert-achievement.webp" width={1400} height={989} loading="lazy" decoding="async" alt="Certificate of achievement: Omar Mubaidin, member of chaitech, advanced to the MVP Development Stage of the Jordan 2076 Hackathon" />
        </div>
      </div>
    </section>
  )
}
