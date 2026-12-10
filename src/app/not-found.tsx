import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Page not found | Omar Mubaidin', robots: { index: false } }

export default function NotFound() {
  return (
    <div className="plain plain-red">
      <h1>This page didn’t show up.</h1>
      <p>The address is wrong, or I moved it.</p>
      <a className="btn" href="/">Back to the start</a>
    </div>
  )
}
