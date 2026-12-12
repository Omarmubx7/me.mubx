// "MUBX" drawn with the logo's own lettering, so the name never appears in another font.
// The image is used as a mask: the letters take whatever colour the text has.

import type { CSSProperties } from 'react'

const MASK = 'url(/images/mubx-wordmark.png) center / contain no-repeat'

export default function Wordmark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span
      role="img"
      aria-label="MUBX"
      className={className}
      style={{
        display: 'inline-block',
        height: '1em',
        aspectRatio: '1678 / 477',
        backgroundColor: 'currentColor',
        WebkitMask: MASK,
        mask: MASK,
        ...style,
      }}
    />
  )
}
