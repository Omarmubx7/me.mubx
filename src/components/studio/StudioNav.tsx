'use client'

import Wordmark from '@/components/Wordmark'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const CALENDLY = 'https://calendly.com/omarmubaidincs/30min'

const links = [
  { label: 'Results', href: '/#bridge' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/#contact' },
]

export default function StudioNav() {
  const pathname = usePathname()
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (pathname.startsWith('/links')) return null

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[200] transition-colors duration-500 ${
        solid ? 'border-b border-white/10 bg-[#0D0D0D]/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 md:px-12">
        <Link href="/" className="flex items-center gap-3" aria-label="MUBX Studio home">
          <Wordmark className="text-[15px] text-[#EDE8E4]" />
          <span className="hidden text-[11px] uppercase tracking-[0.22em] text-white/50 sm:block">Studio</span>
        </Link>

        <nav className="flex items-center gap-6 md:gap-8">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="hidden text-sm text-white/55 transition-colors hover:text-white sm:block"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15 px-4 py-2 text-sm text-[#EDE8E4] transition-colors hover:border-[#FF2E2E] hover:bg-[#FF2E2E]"
          >
            Book a free call
          </a>
        </nav>
      </div>
    </header>
  )
}
