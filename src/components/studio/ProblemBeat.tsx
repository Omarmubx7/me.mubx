'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, useMotionValue } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import BeforeAfter from './BeforeAfter'
import BeforeMock, { type WireKind } from './BeforeMock'

export interface BeatProps {
  id: string
  index: string
  pain: string
  fix: string
  body: string
  proof: { value: string; label: string }[]
  project: {
    name: string
    link: string
    screenshot: string
    wire: WireKind
  }
}

const CALENDLY = 'https://calendly.com/omarmubaidincs/30min'

function ProofRow({ proof }: { proof: BeatProps['proof'] }) {
  return (
    <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-4 lg:mt-8 lg:pt-6">
      {proof.map((p) => (
        <div key={p.label}>
          <dt className="text-[11px] uppercase tracking-[0.16em] text-white/45">{p.label}</dt>
          <dd className="mt-1 text-xl lg:text-2xl font-medium tracking-tight text-[#EDE8E4]">{p.value}</dd>
        </div>
      ))}
    </dl>
  )
}

function BeatLinks({ link }: { link: string }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-8 lg:flex-col lg:items-start lg:gap-4">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-[#EDE8E4] transition-colors hover:border-[#FF2E2E] hover:bg-[#FF2E2E]"
      >
        <span className="truncate">Visit {hostOf(link)}</span> <ArrowUpRight className="h-4 w-4 shrink-0" />
      </a>
      <BeatCta />
    </div>
  )
}

function BeatCta() {
  return (
    <a
      href={CALENDLY}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-medium text-[#FF2E2E] transition-colors hover:text-white"
    >
      Build something like this <ArrowUpRight className="h-4 w-4" />
    </a>
  )
}

const hostOf = (link: string) => link.replace(/^https?:\/\//, '').replace(/\/$/, '')

/** Reduced motion: no pinning, no scroll-linked effects. Static side by side. */
function StaticBeat({ id, index, pain, fix, body, proof, project }: BeatProps) {
  const done = useMotionValue(1)
  return (
    <section id={id} className="px-6 py-24 md:px-12">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">{index}</p>
          <p className="mt-4 text-xl text-white/55">{pain}</p>
          <h2 className="mt-4 text-4xl font-medium leading-[1.05] tracking-tight text-[#EDE8E4] md:text-5xl">{fix}</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/60">{body}</p>
          <ProofRow proof={proof} />
          <BeatLinks link={project.link} />
        </div>
        <BeforeAfter
          progress={done}
          before={<BeforeMock kind={project.wire} />}
          afterSrc={project.screenshot}
          afterAlt={`${project.name} after`}
          host={hostOf(project.link)}
        />
      </div>
    </section>
  )
}

/** Pinned scene: pain -> before/after wipe -> fix + proof, driven by scroll. */
function ScrollBeat({ id, index, pain, fix, body, proof, project }: BeatProps) {
  const ref = useRef<HTMLElement>(null)
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => setHydrated(true), [])
  const { scrollYProgress } = useScroll({ target: hydrated ? ref : undefined, offset: ['start start', 'end end'] })

  const wipe = useTransform(scrollYProgress, [0.18, 0.62], [0, 1], { clamp: true })
  const painOpacity = useTransform(scrollYProgress, [0.0, 0.28, 0.4], [1, 1, 0])
  const painY = useTransform(scrollYProgress, [0.28, 0.4], [0, -24])
  const fixOpacity = useTransform(scrollYProgress, [0.34, 0.5], [0, 1])
  const fixY = useTransform(scrollYProgress, [0.34, 0.5], [24, 0])
  const proofOpacity = useTransform(scrollYProgress, [0.58, 0.72], [0, 1])
  const proofEvents = useTransform(proofOpacity, (v) => (v > 0.5 ? 'auto' : 'none'))

  return (
    <section ref={ref} id={id} className="relative h-[280vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden px-6 pt-16 md:px-12 lg:pt-0">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">{index}</p>

            <div className="grid items-start">
            <motion.p
              style={{ opacity: painOpacity, y: painY }}
              className="mt-5 [grid-area:1/1] text-3xl font-light leading-[1.15] tracking-tight text-white/85 md:text-5xl"
            >
              {pain}
            </motion.p>

            <motion.div style={{ opacity: fixOpacity, y: fixY }} className="mt-3 [grid-area:1/1] lg:mt-5">
              <h2 className="text-3xl font-medium leading-[1.05] tracking-tight text-[#EDE8E4] md:text-5xl">{fix}</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60 lg:mt-5 lg:text-base [@media(max-width:1023px)_and_(max-height:760px)]:hidden">{body}</p>
              <motion.div style={{ opacity: proofOpacity, pointerEvents: proofEvents }}>
                <ProofRow proof={proof} />
                <BeatLinks link={project.link} />
              </motion.div>
            </motion.div>
            </div>
          </div>

          <BeforeAfter
            progress={wipe}
            before={<BeforeMock kind={project.wire} />}
            afterSrc={project.screenshot}
            afterAlt={`${project.name} after`}
            host={hostOf(project.link)}
          />
        </div>
      </div>
    </section>
  )
}

export default function ProblemBeat(props: BeatProps) {
  const reduced = useReducedMotion()
  return reduced ? <StaticBeat {...props} /> : <ScrollBeat {...props} />
}
