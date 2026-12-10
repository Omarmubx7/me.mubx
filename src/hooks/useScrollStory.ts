'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
  ScrollTrigger.config({ ignoreMobileResize: true })
}

export { gsap, ScrollTrigger }

/** True when scroll effects should run. Set on <html> before first paint. */
export const motionOn = () => document.documentElement.classList.contains('motion')

/** Phones and modest machines get lighter versions of the same effects. */
export const isLowPower = () => {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  return (
    !!nav.connection?.saveData ||
    (nav.deviceMemory ?? 8) <= 4 ||
    navigator.hardwareConcurrency <= 4 ||
    window.matchMedia('(pointer: coarse)').matches
  )
}

/** Runs jobs one at a time, letting the browser breathe in between. */
let line: Promise<unknown> = Promise.resolve()
export function whenFree(job: () => void) {
  line = line.then(
    () =>
      new Promise<void>((done) => {
        const run = () => {
          job()
          done()
        }
        if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 400 })
        else setTimeout(run, 30)
      }),
  )
}

/**
 * Gives a chapter its scroll story. `setup` runs once on the client, only when
 * motion is allowed; every GSAP object it creates is cleaned up with it.
 */
export function useScrollStory<T extends HTMLElement = HTMLElement>(setup: (root: T) => void | (() => void)) {
  const ref = useRef<T>(null)
  const latest = useRef(setup)

  useEffect(() => {
    const root = ref.current
    if (!root || !motionOn()) return
    let cleanup: void | (() => void)
    let ctx: gsap.Context | undefined
    let gone = false
    whenFree(() => {
      if (gone) return
      ctx = gsap.context(() => {
        cleanup = latest.current(root)
      }, root)
    })
    return () => {
      gone = true
      cleanup?.()
      ctx?.revert()
    }
  }, [])

  return ref
}

/** Calls `fn` with 0–1 as `el` scrolls between two points. */
export function onProgress(el: Element, fn: (p: number) => void, start = 'top top', end = 'bottom bottom') {
  return ScrollTrigger.create({
    trigger: el,
    start,
    end,
    onUpdate: (s) => fn(s.progress),
    onRefresh: (s) => fn(s.progress),
  })
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
/** Where `p` sits between a and b, as 0–1. */
export const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
export const smooth = (t: number) => t * t * (3 - 2 * t)
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
