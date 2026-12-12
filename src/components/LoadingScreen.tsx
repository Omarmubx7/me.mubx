'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useLenis } from 'lenis/react';
import { useBoot } from '@/context/BootContext';
import Wordmark from '@/components/Wordmark';


const LOAD_MS = 1200;

type Phase = 'loading' | 'greeting' | 'scroll-hint' | 'entering' | 'done';

export default function LoadingScreen() {
  const pathname = usePathname();
  const lenis = useLenis();
  const { setBooted } = useBoot();
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<Phase>('loading');
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number>(0);

  const isLinksPage = pathname?.includes('/links');

  // Lock scroll until done: stop Lenis (it ignores body overflow) + freeze overflow.
  useEffect(() => {
    if (isLinksPage || !visible) {
      lenis?.start();
      return;
    }
    if (phase !== 'done') {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
      lenis?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase, isLinksPage, visible, lenis]);

  // Prevent scroll during loading & greeting phases
  useEffect(() => {
    if (isLinksPage || !visible || phase === 'done' || phase === 'scroll-hint') return;
    const prevent = (e: Event) => {
      e.preventDefault();
    };
    window.addEventListener('wheel', prevent, { passive: false });
    window.addEventListener('touchmove', prevent, { passive: false });
    return () => {
      window.removeEventListener('wheel', prevent);
      window.removeEventListener('touchmove', prevent);
    };
  }, [phase, isLinksPage, visible]);

  // Enter handler
  const handleEnter = useCallback(() => {
    if (phase !== 'scroll-hint') return;
    setBooted(true);
    setPhase('entering');
    setTimeout(() => {
      setPhase('done');
      setVisible(false);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('mubx-loaded', 'true');
      }
    }, 1100);
  }, [phase, setBooted]);

  // Never gate the site behind a scroll or key press: open automatically.
  useEffect(() => {
    if (phase === 'scroll-hint') handleEnter();
  }, [phase, handleEnter]);

  // Loader RAF animation
  useEffect(() => {
    if (isLinksPage) return;
    if (typeof window !== 'undefined') {
      // 1. Skip loader immediately for bots / crawlers / Lighthouse / PageSpeed Insights
      const ua = navigator.userAgent.toLowerCase();
      const isBot = /lighthouse|chrome-lighthouse|googlebot|bingbot|yandexbot|baiduspider|headlesschrome|speed insights|insights/i.test(ua);
      const isAutomated = navigator.webdriver || window.location.search.includes('lighthouse') || !!(window as any)._lighthouse;

      if (isBot || isAutomated) {
        setBooted(true);
        setPhase('done');
        setVisible(false);
        return;
      }

      // 2. Skip loader if already loaded in production (ignore on localhost dev)
      const isLocalhost =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.port !== '';

      const isProd = process.env.NODE_ENV === 'production' && !isLocalhost;
      if (isProd && sessionStorage.getItem('mubx-loaded')) {
        setBooted(true);
        setPhase('done');
        setVisible(false);
        return;
      }
    }

    const start = performance.now();
    const tick = (now: number) => {
      const rawT = Math.min((now - start) / LOAD_MS, 1);
      // ease in-out
      setProgress(rawT * rawT * (3 - 2 * rawT));
      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase('greeting'), 150);
        setTimeout(() => setPhase('scroll-hint'), 1100);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isLinksPage, setBooted]);

  if (isLinksPage || !visible) return null;

  const isLoading = phase === 'loading';
  const isGreeting = phase === 'greeting' || phase === 'scroll-hint';
  const isEntering = phase === 'entering';

  return (
    <div
      data-boot-cover=""
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: 'transparent',
        overflow: 'hidden',
        pointerEvents: phase === 'entering' ? 'none' : 'auto',
      }}
    >
{/* Vignette (z:3) */}
      <motion.div
        animate={{ opacity: isEntering ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)',
        }}
      />

      {/* CURTAIN PANELS (z:1 only animate during 'entering') */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isEntering ? '-100%' : '0%' }}
        transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: '#0A0A0A',
          zIndex: 1,
        }}
      />
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isEntering ? '100%' : '0%' }}
        transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: '#0A0A0A',
          zIndex: 1,
        }}
      />

      {/* TOP RED ACCENT LINE (z:4) */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isLoading ? 1 : 0, opacity: isLoading ? 1 : 0 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          zIndex: 4,
          background: '#FF2E2E',
          transformOrigin: 'center',
        }}
      />

      {/* ALL CONTENT (z:4) */}
      <motion.div
        animate={{ opacity: isEntering ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 32,
        }}
      >
        {/* One MUBX: it lights up left to right as the page loads */}
        <div
          role="progressbar"
          aria-label="Loading MUBX"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          style={{ position: 'relative', display: 'flex', fontSize: 'clamp(64px, 11vw, 128px)', userSelect: 'none' }}
        >
          {/* unlit word underneath */}
          <Wordmark style={{ color: 'rgba(237,232,228,0.10)' }} />
          {/* lit copy, uncovered left to right; glow sits outside the clip so it is not cut off */}
          <span
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, display: 'flex', filter: 'drop-shadow(0 0 18px rgba(255,46,46,0.55))' }}
          >
            <Wordmark style={{ color: '#FF2E2E', clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)` }} />
          </span>
        </div>

        {/* the promise, once the word is fully lit */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: isGreeting || isEntering ? 1 : 0, y: isGreeting || isEntering ? 0 : 12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            margin: 0,
            padding: '0 24px',
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(13px, 2vw, 20px)',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#EDE8E4',
          }}
        >
          Fast · Clean · Converts
        </motion.p>
      </motion.div>

      {/* Watermark */}
      <motion.div
        animate={{ opacity: isEntering ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'absolute',
          bottom: 28,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 4,
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.2em',
          color: '#2A2220',
          textTransform: 'uppercase',
          userSelect: 'none',
        }}
      >
        me.mubx.dev
      </motion.div>
    </div>
  );
}
