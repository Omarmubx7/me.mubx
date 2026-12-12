'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useBoot } from '@/context/BootContext'
import Wordmark from '@/components/Wordmark'

const CALENDLY = 'https://calendly.com/omarmubaidincs/30min'
const EASE = [0.16, 1, 0.3, 1] as const

export default function StudioHero({ shipped }: { shipped: number }) {
  const reduced = useReducedMotion()
  const { booted } = useBoot()
  const { scrollY } = useScroll()
  const fade = useTransform(scrollY, [0, 500], [1, 0])
  const lift = useTransform(scrollY, [0, 500], [0, -60])

  const show = reduced || booted
  const item = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 28 },
    animate: show ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    transition: { duration: 0.9, delay, ease: EASE },
  })

  return (
    <section id="hero" className="relative flex min-h-dvh items-center overflow-hidden bg-[#0D0D0D] px-6 md:px-12">
      {/* quiet atmosphere: one soft red light, fine grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 70% 35%, rgba(255,46,46,0.10), transparent 70%), radial-gradient(40% 40% at 10% 90%, rgba(255,46,46,0.04), transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(70% 70% at 50% 40%, #000, transparent)',
          WebkitMaskImage: 'radial-gradient(70% 70% at 50% 40%, #000, transparent)',
        }}
      />

      <motion.div
        style={reduced ? undefined : { opacity: fade, y: lift }}
        className="relative z-10 mx-auto w-full max-w-[1200px] pb-28 pt-32"
      >
        <motion.p
          {...item(0.05)}
          className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-white/55"
        >
          <span className="h-px w-8 bg-[#FF2E2E]" />
          <span className="flex items-center gap-2">
            <Wordmark />
            Studio
          </span>
          <span className="text-white/25">/</span>
          Founded 2025
        </motion.p>

        <h1 className="mt-8 max-w-4xl text-[clamp(2.6rem,7.2vw,6.2rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#EDE8E4]">
          <motion.span {...item(0.15)} className="block">
            Websites that load fast,
          </motion.span>
          <motion.span {...item(0.27)} className="block text-white/45">
            look clean,
          </motion.span>
          <motion.span {...item(0.39)} className="block">
            and <span className="text-[#FF2E2E]">convert.</span>
          </motion.span>
        </h1>

        <motion.p {...item(0.55)} className="mt-8 max-w-xl text-lg leading-relaxed text-white/60">
          We are a small team that builds your website and the automation behind it, so your business
          runs faster and wins more customers.
        </motion.p>

        <motion.div {...item(0.7)} className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-[#FF2E2E] px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#e62727] hover:shadow-[0_10px_40px_-10px_rgba(255,46,46,0.7)]"
          >
            Book a free call
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a href="#bridge" className="text-sm text-white/55 transition-colors hover:text-white">
            See the before &amp; after ↓
          </a>
        </motion.div>

        {/* numbers, Moonsworth-style quiet strip */}
        <motion.dl
          {...item(0.85)}
          className="mt-20 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-6"
        >
          {[
            { v: '2025', l: 'Founded' },
            { v: String(shipped), l: 'Products shipped' },
            { v: 'Amman', l: 'Jordan' },
          ].map((s) => (
            <div key={s.l}>
              <dd className="text-2xl font-medium tracking-tight text-[#EDE8E4] md:text-3xl">{s.v}</dd>
              <dt className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/40">{s.l}</dt>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  )
}
