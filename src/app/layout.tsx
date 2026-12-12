import type { Metadata, Viewport } from 'next'
import 'lenis/dist/lenis.css'
import './globals.css'
import './chapters.css'
import './united.css'
import JsonLd from '@/components/JsonLd'
import Nav from '@/components/story/Nav'
import Shell from '@/components/story/Shell'
import { siteConfig } from '@/config/seo'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: 'Omar Mubaidin',
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: 'Omar Mubaidin', url: siteConfig.url }],
  creator: 'Omar Mubaidin',
  alternates: { canonical: '/' },
  manifest: '/manifest.json',
  icons: { icon: '/favicon.ico', apple: '/brand-icon.png' },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: 'Omar Mubaidin',
    locale: 'en_US',
    type: 'website',
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: 'Omar Mubaidin, web developer in Amman, Jordan' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@omarmubx',
    creator: '@omarmubx',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: '#DC0D31' }

// Runs before first paint: pinned, scroll-driven layouts only exist when the
// visitor hasn't asked for less motion.
const motionScript = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        <link rel="preload" href="/fonts/mona-sans-sub.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM context" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM context (extended)" />
      </head>
      <body>
        <a href="#main-content" className="skip">Skip to content</a>
        <Shell />
        <Nav />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Omar Mubaidin',
            alternateName: ['MUBX', 'عمر مبيضين'],
            url: siteConfig.url,
            image: `${siteConfig.url}/omarmub.webp`,
            jobTitle: 'Web Developer',
            description: siteConfig.description,
            worksFor: { '@type': 'Organization', name: 'MUBX', url: siteConfig.links.company },
            address: { '@type': 'PostalAddress', addressLocality: 'Amman', addressCountry: 'JO' },
            affiliation: {
              '@type': 'CollegeOrUniversity',
              name: 'Al Hussein Technical University (HTU)',
              alternateName: 'HTU',
              url: 'https://htu.edu.jo',
            },
            sameAs: [siteConfig.links.github, siteConfig.links.linkedin, siteConfig.links.instagram],
            knowsAbout: ['Web Development', 'Web Design', 'Next.js', 'React', 'TypeScript', 'Three.js'],
          }}
        />
        <main id="main-content">{children}</main>
      </body>
    </html>
  )
}
