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
      // Two more pieces of paper: the first pair settles back, GitHub and then the drone certificate land on top.
      .to('.ach-b', { opacity: 0, y: -30, duration: 0.3 }, 3.5)
      .to('.cert-a', { scale: 0.78, xPercent: -10, opacity: 0.55, duration: 0.6 }, 3.5)
      .to('.cert-b', { scale: 0.78, xPercent: 10, opacity: 0.55, duration: 0.6 }, 3.5)
      .from('.ach-c', { opacity: 0, y: 30, duration: 0.4 }, 3.7)
      .from('.cert-c', { xPercent: 140, rotation: 12, duration: 0.7, ease: 'power2.out' }, 3.7)
      .to('.ach-c', { opacity: 0, y: -30, duration: 0.3 }, 4.7)
      .from('.ach-d', { opacity: 0, y: 30, duration: 0.4 }, 4.9)
      .to('.cert-c', { scale: 0.82, xPercent: -16, duration: 0.6 }, 4.8)
      .from('.cert-d', { xPercent: 140, rotation: -12, duration: 0.7, ease: 'power2.out' }, 4.8)
      .to({}, { duration: 0.5 })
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
            <p className="ach-c">
              October 2026. DataCamp, GitHub Foundations: nine hours on version control, the tool this whole site is built and published with.
            </p>
            <p className="ach-d">
              Also in 2026 I finished the EU online drone training, A1/A3 open category. Valid until July 2031.
            </p>
          </div>
        </div>
        <div className="certs">
          <img className="cert cert-a" src="/story/cert-participation.webp" width={1400} height={989} loading="lazy" decoding="async" alt="Certificate of participation, Jordan 2076 Bootcamp, 27–29 September 2026, presented to Omar Mubaidin" />
          <img className="cert cert-b" src="/story/cert-achievement.webp" width={1400} height={989} loading="lazy" decoding="async" alt="Certificate of achievement: Omar Mubaidin, member of chaitech, advanced to the MVP Development Stage of the Jordan 2076 Hackathon" />
          <img className="cert cert-c" src="/story/cert-github.webp" width={1400} height={808} loading="lazy" decoding="async" alt="DataCamp statement of accomplishment: Omar Mubaidin completed GitHub Foundations, 9 hours, on 16 October 2026" />
          <img className="cert cert-d" src="/story/cert-drone.webp" width={1400} height={991} loading="lazy" decoding="async" alt="EU drone proof of completion of the online training, subcategory A1/A3, issued to Omar Mubaidin, valid until 13 July 2031" />
        </div>
      </div>
    </section>
  )
}
