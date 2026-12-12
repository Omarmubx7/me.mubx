// Wireframe "before": the bare structure of each finished site, drawn from how
// that site is actually built. One layout per project, never a shared template.
// Illustrative only, not a screenshot of any client's real previous site.
// Sizes use container query units so each wireframe scales with its frame.

import type { CSSProperties, ReactNode } from 'react'

export type WireKind = 'htubridge' | 'mubxai' | 'mubxbot' | 'jordan'

const LINE = 'rgba(237,232,228,0.30)'
const MID = 'rgba(237,232,228,0.18)'
const FAINT = 'rgba(237,232,228,0.09)'
const TEXT = 'rgba(237,232,228,0.62)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'

/* ---------- primitives ---------- */

function Bar({ w, h = 1.2, strong = false }: { w: string; h?: number; strong?: boolean }) {
  return (
    <div
      style={{
        width: w,
        height: `${h}cqw`,
        borderRadius: '0.3cqw',
        background: strong ? 'rgba(237,232,228,0.34)' : FAINT,
      }}
    />
  )
}

function Box({ style, children }: { style?: CSSProperties; children?: ReactNode }) {
  return (
    <div style={{ border: `0.15cqw solid ${LINE}`, borderRadius: '0.4cqw', ...style }}>{children}</div>
  )
}

function Tag({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        fontFamily: MONO,
        fontSize: '1.15cqw',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: TEXT,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

function Cross({ dashed = true }: { dashed?: boolean }) {
  return (
    <svg width="100%" height="100%" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
      <line x1="0" y1="0" x2="100%" y2="100%" stroke={FAINT} strokeWidth="1.5" strokeDasharray={dashed ? '6 6' : undefined} />
      <line x1="100%" y1="0" x2="0" y2="100%" stroke={FAINT} strokeWidth="1.5" strokeDasharray={dashed ? '6 6' : undefined} />
    </svg>
  )
}

function Stage({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 select-none overflow-hidden"
      style={{
        containerType: 'inline-size',
        background: '#121212',
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '3cqw 3cqw',
        color: TEXT,
        fontFamily: MONO,
      }}
    >
      {children}
    </div>
  )
}

/* ---------- Jordan FA: photo hero + overlay, 6-link nav, giant name, stat row, 2 CTAs ---------- */

function JordanWire() {
  return (
    <Stage>
      {/* full-bleed photo placeholder with dark overlay */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Cross />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.05), rgba(0,0,0,0.55))' }} />
      </div>
      <Tag style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: '1.2cqw', fontSize: '0.95cqw', opacity: 0.6 }}>
        [ stadium photo + dark overlay ]
      </Tag>

      {/* nav: shield + wordmark, 6 links, badge + 3 social icons */}
      <div style={{ position: 'absolute', inset: '1.8cqw 3cqw auto 3cqw', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1cqw' }}>
          <Box style={{ width: '2.4cqw', height: '3cqw', borderRadius: '0.4cqw 0.4cqw 1.2cqw 1.2cqw' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4cqw' }}>
            <Tag style={{ fontSize: '1.3cqw', color: 'rgba(237,232,228,0.85)' }}>Jordan</Tag>
            <Bar w="7cqw" h={0.7} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '2cqw' }}>
          {['Stats', 'Kits', 'Squad', 'Coach', 'Journey', 'Schedule'].map((n) => (
            <Tag key={n} style={{ fontSize: '1cqw' }}>
              {n}
            </Tag>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2cqw' }}>
          <Box style={{ width: '8cqw', height: '3.2cqw' }} />
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: '1.6cqw', height: '1.6cqw', borderRadius: '50%', border: `0.15cqw solid ${LINE}` }} />
          ))}
        </div>
      </div>

      {/* centered hero stack */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: '20%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.3cqw' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.4cqw' }}>
          <Box style={{ padding: '0.5cqw 1.4cqw' }}>
            <Tag style={{ fontSize: '0.95cqw' }}>● Historic first</Tag>
          </Box>
          <Bar w="7cqw" h={0.8} />
        </div>
        <div
          style={{
            fontFamily: 'Impact, "Arial Narrow", "Helvetica Neue", sans-serif',
            fontSize: '15cqw',
            lineHeight: 0.9,
            letterSpacing: '0.01em',
            color: 'transparent',
            WebkitTextStroke: `0.2cqw ${LINE}`,
          }}
        >
          JORDAN
        </div>
        <Bar w="22cqw" h={1.8} strong />

        {/* stat row: big number + label | badge + text */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.4cqw', marginTop: '0.6cqw' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1cqw' }}>
            <div style={{ fontSize: '5cqw', lineHeight: 1, color: LINE, fontFamily: 'Impact, sans-serif' }}>00</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5cqw' }}>
              <Bar w="6cqw" h={0.8} />
              <Bar w="4cqw" h={0.8} />
            </div>
          </div>
          <div style={{ width: '0.15cqw', height: '4.4cqw', background: MID }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '1cqw' }}>
            <div style={{ width: '4.4cqw', height: '4.4cqw', borderRadius: '50%', border: `0.2cqw solid ${LINE}` }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5cqw' }}>
              <Bar w="6cqw" h={0.8} />
              <Bar w="9cqw" h={1.1} strong />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.7cqw', marginTop: '0.8cqw' }}>
          <Bar w="48cqw" h={0.9} />
          <Bar w="32cqw" h={0.9} />
        </div>

        <div style={{ display: 'flex', gap: '1.4cqw', marginTop: '1.2cqw' }}>
          <div style={{ width: '14cqw', height: '4cqw', background: MID, border: `0.15cqw solid ${LINE}`, borderRadius: '0.3cqw' }} />
          <Box style={{ width: '16cqw', height: '4cqw' }} />
        </div>
        <div style={{ display: 'flex', gap: '0.8cqw', marginTop: '1cqw' }}>
          <div style={{ width: '4cqw', height: '0.3cqw', background: LINE }} />
          <div style={{ width: '4cqw', height: '0.3cqw', background: FAINT }} />
        </div>
      </div>
    </Stage>
  )
}

/* ---------- MUBXAI course tracker: app header, title + progress card, status + side actions, 6 stat tiles ---------- */

function MubxaiWire() {
  const card = (style: CSSProperties, children?: ReactNode) => (
    <Box style={{ position: 'absolute', borderRadius: '1cqw', ...style }}>{children}</Box>
  )
  const stats = ['Credits done', 'True CGPA', 'Progress', 'CH left', 'Courses', 'Status']
  return (
    <Stage>
      {/* header: logo, major switcher, two buttons, badge */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '6.2cqw', borderBottom: `0.12cqw solid ${MID}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1cqw' }}>
        <Box style={{ width: '2.6cqw', height: '2.6cqw', borderRadius: '0.5cqw' }} />
        <Tag style={{ fontSize: '1.1cqw' }}>MUBXAI</Tag>
        <Box style={{ width: '13.5cqw', height: '2.8cqw' }} />
        <div style={{ width: '9.5cqw', height: '2.6cqw', borderRadius: '0.5cqw', background: MID, border: `0.15cqw solid ${LINE}` }} />
        <div style={{ width: '10.5cqw', height: '2.6cqw', borderRadius: '0.5cqw', background: MID, border: `0.15cqw solid ${LINE}` }} />
        <Box style={{ width: '3cqw', height: '3cqw' }} />
      </div>

      <div style={{ position: 'absolute', left: '1.8cqw', top: '9.8cqw', display: 'flex', flexDirection: 'column', gap: '1cqw' }}>
        <Tag style={{ fontSize: '0.9cqw' }}>| Degree progress</Tag>
        <Tag style={{ fontSize: '3.6cqw', lineHeight: 1, letterSpacing: 0, textTransform: 'none', color: 'rgba(237,232,228,0.85)' }}>Course Tracker</Tag>
        <Bar w="14cqw" h={0.7} />
      </div>

      {card({ left: '66.5cqw', right: '2.2cqw', top: '9.4cqw', height: '13.6cqw', padding: '1.8cqw 2cqw' }, (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.3cqw' }}>
          <Tag style={{ fontSize: '0.9cqw' }}>Overall progress</Tag>
          <Bar w="35%" h={2.4} strong />
          <div style={{ height: '0.5cqw', background: FAINT }}>
            <div style={{ width: '53%', height: '100%', background: LINE }} />
          </div>
          <Bar w="100%" h={0.7} />
        </div>
      ))}

      {/* status card, graduation card, two actions */}
      {card({ left: '1.8cqw', width: '74.6cqw', top: '26.8cqw', height: '18.6cqw', padding: '1.8cqw' }, (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.8cqw' }}>
          <Box style={{ width: '5cqw', height: '5cqw', borderRadius: '1cqw' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9cqw', width: '40cqw' }}>
            <Bar w="35%" h={1.6} strong />
            <Bar w="62%" h={0.8} />
          </div>
        </div>
      ))}
      {card({ left: '77.8cqw', right: '2.2cqw', top: '26.8cqw', height: '9.4cqw', padding: '1.6cqw', display: 'flex', flexDirection: 'column', gap: '1cqw' }, (
        <>
          <Tag style={{ fontSize: '0.9cqw' }}>Graduation</Tag>
          <Bar w="80%" h={1.3} strong />
          <Bar w="55%" h={1.3} strong />
        </>
      ))}
      <div style={{ position: 'absolute', left: '77.8cqw', right: '2.2cqw', top: '37.2cqw', height: '3.7cqw', borderRadius: '0.6cqw', background: MID, border: `0.15cqw solid ${LINE}`, display: 'grid', placeItems: 'center' }}>
        <Tag style={{ fontSize: '0.85cqw' }}>Semester planner</Tag>
      </div>
      {card({ left: '77.8cqw', right: '2.2cqw', top: '41.8cqw', height: '3.6cqw', borderRadius: '0.6cqw', display: 'grid', placeItems: 'center' }, <Tag style={{ fontSize: '0.85cqw' }}>GPA calculator</Tag>)}

      {/* six stat tiles */}
      <div style={{ position: 'absolute', left: '1.8cqw', right: '2.2cqw', top: '47.3cqw', height: '11.9cqw', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1cqw' }}>
        {stats.map((label) => (
          <Box key={label} style={{ borderRadius: '1cqw', padding: '1.2cqw', display: 'flex', flexDirection: 'column', gap: '1.3cqw' }}>
            <Tag style={{ fontSize: '0.75cqw' }}>{label}</Tag>
            <Bar w="50%" h={1.7} strong />
            <Bar w="80%" h={0.7} />
          </Box>
        ))}
      </div>

      {card({ left: '1.8cqw', right: '2.2cqw', top: '61.3cqw', height: '4cqw' })}
    </Stage>
  )
}

/* ---------- HTU Bridge: top nav, suspension bridge behind a two-line headline, text left, 2 buttons right ---------- */

function HtuBridgeWire() {
  const hang = [56, 59, 62, 65, 68, 71, 74, 77, 80, 83, 86, 89, 92, 95, 98]
  return (
    <Stage>
      <div style={{ position: 'absolute', left: '4cqw', right: '4cqw', top: '1.2cqw', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8cqw' }}>
          <Box style={{ width: '2.4cqw', height: '2.4cqw', borderRadius: '0.6cqw' }} />
          <Tag style={{ fontSize: '1.2cqw' }}>HTU Bridge</Tag>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.8cqw' }}>
          {['How it works', 'The file', 'Privacy', 'Questions'].map((n) => (
            <Tag key={n} style={{ fontSize: '0.85cqw' }}>
              {n}
            </Tag>
          ))}
          <Box style={{ width: '5cqw', height: '2.4cqw', borderRadius: '2cqw' }} />
          <div style={{ width: '5.4cqw', height: '2.8cqw', borderRadius: '2cqw', background: MID, border: `0.15cqw solid ${LINE}` }} />
        </div>
      </div>

      {/* suspension bridge: two towers, cables, hangers, deck */}
      <svg viewBox="0 0 100 62.5" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} fill="none" stroke={LINE} strokeWidth="0.18">
        <path d="M50 52 V21 H53 V52 M82.6 54 V22 H85 V54" strokeWidth="0.35" />
        <path d="M34 35 Q44 33 51.5 21.5 Q67.5 56 84 22.5 Q92 37 100 43" />
        <path d="M34 34 L100 46 M34 35.5 L100 48" />
        {hang.map((x) => (
          <line key={x} x1={x} y1={x < 82 ? 38.8 - Math.pow((x - 67.5) / 16, 2) * 16 : 22.5 + (x - 84) * 1.3} x2={x} y2={34 + (x - 34) * 0.18} strokeDasharray="0.8 0.5" />
        ))}
      </svg>

      <div style={{ position: 'absolute', left: '4cqw', top: '29cqw', fontFamily: '"Arial Narrow", "Helvetica Neue", sans-serif', fontWeight: 800, fontSize: '9cqw', lineHeight: 1.02, letterSpacing: '-0.02em', color: 'transparent', WebkitTextStroke: `0.18cqw ${LINE}` }}>
        <div>Your course,</div>
        <div>across the bridge.</div>
      </div>

      <div style={{ position: 'absolute', left: '4cqw', bottom: '4.6cqw', display: 'flex', flexDirection: 'column', gap: '1cqw' }}>
        <Bar w="27cqw" h={0.9} />
        <Bar w="28cqw" h={0.9} />
        <Bar w="14cqw" h={0.9} />
      </div>
      <div style={{ position: 'absolute', right: '4cqw', bottom: '4.4cqw', display: 'flex', gap: '1cqw' }}>
        <div style={{ width: '11.6cqw', height: '3.9cqw', borderRadius: '3cqw', background: MID, border: `0.15cqw solid ${LINE}` }} />
        <Box style={{ width: '16cqw', height: '3.9cqw', borderRadius: '3cqw' }} />
      </div>
    </Stage>
  )
}

/* ---------- MUBXbot: app header, semester progress strip, centered prompt, 2x3 choices, chat input ---------- */

function MubxbotWire() {
  const choices = ["Who's free now?", 'Which week?', "Someone's hours", 'Find an email', 'Find an office', 'Departments']
  return (
    <Stage>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '4.1cqw', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.4cqw', borderBottom: `0.12cqw solid ${MID}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9cqw' }}>
          <Box style={{ width: '2.5cqw', height: '2.5cqw', borderRadius: '0.7cqw' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5cqw' }}>
            <Tag style={{ fontSize: '1.1cqw', lineHeight: 1 }}>MUBXbot</Tag>
            <Bar w="16cqw" h={0.6} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '2cqw' }}>
          {[0, 1, 2].map((i) => (
            <Box key={i} style={{ width: '1.2cqw', height: '1.2cqw' }} />
          ))}
        </div>
      </div>

      {/* semester strip with progress line */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: '4.1cqw', height: '3.1cqw', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.6cqw', borderBottom: `0.12cqw solid ${FAINT}` }}>
        <Tag style={{ fontSize: '0.95cqw' }}>● Semester · week 00 / 16</Tag>
        <Tag style={{ fontSize: '0.95cqw' }}>00 days left ▾</Tag>
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: '63%', height: '0.2cqw', background: LINE }} />
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, top: '18.8cqw', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5cqw' }}>
        <Box style={{ width: '3.4cqw', height: '3.4cqw', borderRadius: '0.9cqw' }} />
        <Tag style={{ fontSize: '1.9cqw', textTransform: 'none', letterSpacing: 0 }}>What can I help you find?</Tag>
        <Bar w="22cqw" h={0.8} />
        <div style={{ marginTop: '1.2cqw', display: 'grid', gridTemplateColumns: 'repeat(2, 22.9cqw)', gap: '0.9cqw' }}>
          {choices.map((c) => (
            <Box key={c} style={{ height: '4.5cqw', borderRadius: '1cqw', display: 'flex', alignItems: 'center', gap: '1cqw', padding: '0 1cqw' }}>
              <div style={{ width: '2.2cqw', height: '2.2cqw', borderRadius: '50%', border: `0.15cqw solid ${MID}` }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5cqw' }}>
                <Tag style={{ fontSize: '0.95cqw', lineHeight: 1, textTransform: 'none' }}>{c}</Tag>
                <Bar w="11cqw" h={0.6} />
              </div>
            </Box>
          ))}
        </div>
      </div>

      <Box style={{ position: 'absolute', left: '23.4cqw', width: '53cqw', bottom: '1cqw', height: '3.8cqw', borderRadius: '3cqw', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1cqw 0 4cqw' }}>
        <Tag style={{ fontSize: '0.95cqw', textTransform: 'none' }}>Ask me anything...</Tag>
        <div style={{ width: '2.6cqw', height: '2.6cqw', borderRadius: '50%', background: MID }} />
      </Box>
    </Stage>
  )
}

export default function BeforeMock({ kind }: { kind: WireKind }) {
  if (kind === 'jordan') return <JordanWire />
  if (kind === 'htubridge') return <HtuBridgeWire />
  if (kind === 'mubxbot') return <MubxbotWire />
  return <MubxaiWire />
}
