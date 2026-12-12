'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const steps = [
  {
    n: '01',
    title: 'Discovery',
    body: 'A free call. We learn your business, your customers and what is slowing you down. No sales pressure, just clarity.',
  },
  {
    n: '02',
    title: 'Architecture',
    body: 'Within 24 hours you get a plan: scope, design direction, fixed price and a launch date. 50% upfront, 50% on launch.',
  },
  {
    n: '03',
    title: 'Development',
    body: 'We build in the open with regular updates. Fast by default, clean by design, two revision rounds included.',
  },
  {
    n: '04',
    title: 'Launch & Growth',
    body: 'We test, deploy and keep tuning performance and conversion after launch, so the result lasts.',
  },
]

export default function StudioProcess() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => setHydrated(true), [])
  const { scrollYProgress } = useScroll({ target: hydrated ? ref : undefined, offset: ['start 75%', 'end 60%'] })
  const line = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="process" className="px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-xs uppercase tracking-[0.2em] text-white/40">04 · Where to start</p>
        <h2 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight text-[#EDE8E4] md:text-6xl">
          Not sure where to start?
          <span className="block text-white/45">Start with one call.</span>
        </h2>

        <div ref={ref} className="relative mt-20 grid gap-10 md:grid-cols-4 md:gap-8">
          {/* track */}
          <div aria-hidden="true" className="absolute left-0 top-[7px] hidden h-px w-full bg-white/10 md:block" />
          <motion.div
            aria-hidden="true"
            className="absolute left-0 top-[7px] hidden h-px bg-[#FF2E2E] md:block"
            style={{ width: reduced ? '100%' : line }}
          />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <span className="relative z-10 block h-[15px] w-[15px] rounded-full border border-[#FF2E2E] bg-[#0D0D0D]" />
              <p className="mt-6 text-xs tracking-[0.18em] text-[#FF2E2E]">{s.n}</p>
              <h3 className="mt-2 text-xl font-medium tracking-tight text-[#EDE8E4]">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
