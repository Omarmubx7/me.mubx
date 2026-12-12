'use client'

import Image from 'next/image'
import { motion, useTransform, type MotionValue } from 'framer-motion'

interface BeforeAfterProps {
  /** 0 = fully "before", 1 = fully "after" */
  progress: MotionValue<number>
  before: React.ReactNode
  afterSrc: string
  afterAlt: string
  host: string
}

export default function BeforeAfter({ progress, before, afterSrc, afterAlt, host }: BeforeAfterProps) {
  // After image is revealed left-to-right behind a moving divider.
  const reveal = useTransform(progress, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`)
  const dividerLeft = useTransform(progress, (v) => `${v * 100}%`)
  const beforeTag = useTransform(progress, [0, 0.6, 1], [1, 1, 0.25])
  const afterTag = useTransform(progress, [0, 0.4, 1], [0.25, 1, 1])
  // Address bar: generic text while showing the made-up "before", real host once the live site shows.
  const oldUrl = useTransform(progress, [0, 0.45, 0.55], [1, 1, 0])
  const liveUrl = useTransform(progress, [0.45, 0.55, 1], [0, 1, 1])

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#111] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      {/* browser chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#161616] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="relative ml-3 h-6 min-w-0 flex-1 overflow-hidden rounded-md bg-white/[0.05] text-[11px] tracking-wide text-white/50">
          <motion.span style={{ opacity: oldUrl }} className="absolute inset-0 truncate px-3 leading-6">
            your-current-website.com
          </motion.span>
          <motion.span style={{ opacity: liveUrl }} className="absolute inset-0 truncate px-3 leading-6">
            {host}
          </motion.span>
        </span>
      </div>

      <div className="relative aspect-[16/10] w-full">
        {/* BEFORE (bottom layer) */}
        <div className="absolute inset-0">{before}</div>

        {/* AFTER (top layer, clipped) */}
        <motion.div className="absolute inset-0" style={{ clipPath: reveal }}>
          <Image
            src={afterSrc}
            alt={afterAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-top"
          />
        </motion.div>

        {/* divider */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-y-0 w-px bg-[#FF2E2E] shadow-[0_0_18px_rgba(255,46,46,0.7)]"
          style={{ left: dividerLeft }}
        >
          <span className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF2E2E] bg-[#0D0D0D]" />
        </motion.div>

        {/* tags */}
        <motion.span
          style={{ opacity: beforeTag }}
          className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/80 backdrop-blur"
        >
          Before · wireframe
        </motion.span>
        <motion.span
          style={{ opacity: afterTag }}
          className="absolute bottom-3 right-3 rounded-full bg-[#FF2E2E] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white"
        >
          After · live site
        </motion.span>
      </div>
    </div>
  )
}
