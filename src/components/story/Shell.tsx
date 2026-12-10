'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, motionOn, ScrollTrigger } from '@/hooks/useScrollStory'

let lenis: Lenis | null = null

export const pauseScroll = (on: boolean) => {
  if (on) lenis?.stop()
  else lenis?.start()
}

export const scrollToY = (y: number) => {
  if (lenis) lenis.scrollTo(y, { duration: 0.7 })
  else window.scrollTo(0, y)
}

/** Smooth scrolling, tied to ScrollTrigger. Native on touch and with reduced motion. */
export default function Shell() {
  useEffect(() => {
    if (!motionOn()) return
    lenis = new Lenis({ anchors: true, lerp: 0.13 })
    const raf = (t: number) => lenis?.raf(t * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => {
      gsap.ticker.remove(raf)
      lenis?.destroy()
      lenis = null
    }
  }, [])
  return null
}
