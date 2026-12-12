'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Wordmark from '@/components/Wordmark'

const CALENDLY = 'https://calendly.com/omarmubaidincs/30min'
const EMAIL = 'mailto:omarmubaidincs@gmail.com'

const links = [
  { label: 'Instagram', href: 'https://www.instagram.com/mubx.dev' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/omarmubaidin' },
  { label: 'GitHub', href: 'https://github.com/Omarmubx7' },
]

export default function StudioClose() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 pb-10 pt-28 md:px-12 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(50% 45% at 50% 40%, rgba(255,46,46,0.09), transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Partner with <Wordmark className="ml-1 align-[-0.1em]" />
          </p>
          <h2 className="mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#EDE8E4]">
            Tell us the problem.
            <span className="block text-white/45">We&rsquo;ll shape the fix.</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#FF2E2E] px-8 py-4 text-sm font-medium text-white transition-all hover:bg-[#e62727] hover:shadow-[0_10px_40px_-10px_rgba(255,46,46,0.7)]"
            >
              Book a free call
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href={EMAIL} className="text-sm text-white/55 transition-colors hover:text-white">
              or email us
            </a>
          </div>
        </motion.div>

        <footer className="mt-28 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row">
          <span>
            © <Wordmark className="mx-0.5 align-[-0.1em]" /> Studio · Founded 2025 · Amman, Jordan
          </span>
          <nav className="flex gap-6">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </section>
  )
}
