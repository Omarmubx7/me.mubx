'use client'

import { useEffect, useRef, useState } from 'react'
import { books } from '@/data/stack'
import { clamp01, gsap, isLowPower, onProgress, range, useScrollStory, warmUp } from '@/hooks/useScrollStory'
import type { Shelf } from './shelfScene'
import { pauseScroll, scrollToY } from './Shell'

const count = (n: number) => (n === 0 ? 'nothing to link yet' : n === 1 ? '1 project' : `${n} projects`)

export default function Bookshelf() {
  const [open, setOpen] = useState(-1)
  const [active, setActive] = useState(-1)
  const [ready, setReady] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const back = useRef<HTMLButtonElement>(null)
  const goTo = useRef<(i: number) => void>(() => {})

  const ref = useScrollStory((root) => {
    const cv = root.querySelector('canvas')!
    let shelf: Shelf | null = null
    let dead = false
    let seen = false
    let p = 0
    let current = -1
    // While someone points at or tabs to a book, it wins over the middle one.
    let held = false

    const choose = (i: number) => {
      if (i === current) return
      current = i
      shelf?.setActive(i)
      setActive(i)
    }

    const st = onProgress(root, (v) => {
      p = range(v, 0.06, 0.94)
      shelf?.setProgress(p)
      if (shelf && !held) choose(v > 0.02 && v < 0.99 ? shelf.nearest() : -1)
    })
    goTo.current = (i) => {
      if (!shelf) return
      held = true
      choose(i)
      scrollToY(st.start + (0.06 + 0.88 * clamp01(shelf.at(i))) * (st.end - st.start))
    }

    const tick = () => {
      if (seen) shelf?.render()
    }
    let begun = false
    const build = async () => {
      if (begun || dead) return
      begun = true
      try {
        const { createShelf } = await import('./shelfScene')
        if (dead) return
        const made = await createShelf(cv, books, isLowPower(), () => close)
        if (dead) return made.dispose()
        shelf = made
        shelf.setProgress(p)
        setReady(true)
      } catch {
        // No 3D here. The plain list is already on the page.
      }
    }
    warmUp(() => void build())
    // Arriving fast? Then build it now.
    let close = false
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        near.disconnect()
        close = true
        build()
      },
      { rootMargin: '150% 0px' },
    )
    near.observe(root)
    const inView = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
    })
    inView.observe(cv)
    gsap.ticker.add(tick)

    const at = (e: MouseEvent) => {
      const r = cv.getBoundingClientRect()
      return shelf?.hit(e.clientX - r.left, e.clientY - r.top) ?? -1
    }
    const over = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const i = at(e)
      held = i >= 0
      cv.style.cursor = held ? 'pointer' : ''
      if (held) choose(i)
    }
    const leave = () => {
      held = false
    }
    const click = (e: MouseEvent) => {
      const i = at(e)
      if (i < 0) return
      choose(i)
      setOpen(i)
    }
    const resize = () => shelf?.resize()
    cv.addEventListener('pointermove', over)
    cv.addEventListener('pointerleave', leave)
    cv.addEventListener('click', click)
    root.addEventListener('focusout', leave)
    window.addEventListener('resize', resize)
    return () => {
      dead = true
      st.kill()
      near.disconnect()
      inView.disconnect()
      gsap.ticker.remove(tick)
      window.removeEventListener('resize', resize)
      root.removeEventListener('focusout', leave)
      shelf?.dispose()
      setReady(false)
    }
  })

  useEffect(() => {
    const d = dialog.current
    if (d && open >= 0 && !d.open) {
      d.showModal()
      back.current?.focus({ preventScroll: true })
      pauseScroll(true)
    }
  }, [open])

  const close = () => {
    pauseScroll(false)
    setOpen(-1)
  }
  const book = open >= 0 ? books[open] : null
  const shown = active >= 0 ? books[active] : null

  return (
    <section ref={ref} id="tech-stack" className={`shelf${ready ? ' is3d' : ''}`}>
      <div className="stage">
        <canvas aria-hidden="true" />
        <div className="shelf-head">
          <h2>The bookshelf</h2>
          <p>Every tool I use is a book. The more projects I’ve built with it, the thicker it gets.</p>
        </div>
        <ul className="shelf-list">
          {books.map((b, i) => (
            <li key={b.name}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                onFocus={(e) => {
                  if (e.currentTarget.matches(':focus-visible')) goTo.current(i)
                }}
              >
                <img src={b.logo} className={b.cover} alt="" width={28} height={28} loading="lazy" />
                <span>{b.name}</span> <small>{count(b.projects.length)}</small>
              </button>
            </li>
          ))}
        </ul>
        {ready && (
          <button type="button" className="shelf-now" tabIndex={-1} aria-hidden="true" data-on={!!shown} onClick={() => shown && setOpen(active)}>
            <b>{shown?.name}</b>
            <span>{shown && `${count(shown.projects.length)}. Open it`}</span>
          </button>
        )}
      </div>

      <dialog
        ref={dialog}
        className="book"
        aria-labelledby="book-name"
        onClose={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        {book && (
          <div className="book-in" key={book.name}>
            <div className="page page-l">
              <img src={book.logo} className={book.cover} alt="" width={128} height={128} />
              <h3 id="book-name">{book.name}</h3>
            </div>
            <div className="page page-r">
              <h4>{book.projects.length ? 'Built with it' : 'Nothing to link yet'}</h4>
              {book.projects.length ? (
                <ul data-lenis-prevent>
                  {book.projects.map((p) => (
                    <li key={p.slug}>
                      {p.status === 'live' ? (
                        <a href={p.url} target="_blank" rel="noopener noreferrer">
                          {p.name}
                          <span className="sr-only"> (new tab)</span>
                        </a>
                      ) : (
                        <>
                          <span>{p.name}</span> <small>{p.kind === 'coursework' ? 'coursework' : 'no longer online'}</small>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>I use it, but none of the projects on this site list it. That’s why the book is thin.</p>
              )}
              <button ref={back} type="button" className="btn" onClick={() => dialog.current?.close()}>
                Put it back
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
