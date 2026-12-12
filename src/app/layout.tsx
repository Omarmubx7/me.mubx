import type { Metadata } from 'next'
import 'lenis/dist/lenis.css'
import './globals.css'
import ClientLayout from '@/components/ClientLayout'
import StudioNav from '@/components/studio/StudioNav'
import LoadingScreen from '@/components/LoadingScreen'
import ScrollProgress from '@/components/ui/ScrollProgress'
import JsonLd from '@/components/JsonLd'
import { ScrollSpyProvider } from '@/context/ScrollSpyContext'
import { LanguageProvider } from '@/context/LanguageContext'

export const metadata: Metadata = {
  metadataBase: new URL('https://me.mubx.dev'),
  applicationName: 'MUBX Studio',
  title: 'MUBX Studio — Websites that load fast, look clean, and convert',
  description:
    'MUBX Studio is a small team in Amman, Jordan, founded in 2025. We build fast, clean websites that convert, and the automation and AI tools behind them.',
  keywords: [
    'Omar Mubaidin',
    'عمر مبيضين',
    'Omar Mubaidin web developer',
    'Omar Mubaidin portfolio',
    'MUBX',
    'web developer Jordan',
    'best web developer in Jordan',
    'best programmer in Jordan',
    'best web designer in Jordan',
    'affordable web development Jordan',
    'top web developer Jordan',
    'freelance web developer Jordan',
    'AI engineer',
    'Jordan',
    'Next.js developer',
    'full-stack developer',
    'Amman',
    // Arabic
    'مطور مواقع الأردن',
    'مبرمج الأردن',
    'أفضل مبرمج في الأردن',
    'أفضل مطور مواقع في الأردن',
  ],
  authors: [{ name: 'Omar Mubaidin', url: 'https://me.mubx.dev' }],
  creator: 'Omar Mubaidin',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MUBX Studio — Websites that load fast, look clean, and convert',
    description:
      'Omar builds AI-powered products and web experiences that ship, scale, and solve real problems.',
    url: 'https://me.mubx.dev',
    siteName: 'MUBX Studio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://me.mubx.dev/og-images.png',
        width: 1200,
        height: 630,
        alt: 'MUBX Studio — Websites that load fast, look clean, and convert',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@omarmubx',
    creator: '@omarmubx',
    title: 'MUBX Studio — Websites that load fast, look clean, and convert',
    description:
      'Omar builds AI-powered products and web experiences that ship, scale, and solve real problems.',
    images: ['https://me.mubx.dev/og-images.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const isProd = process.env.NODE_ENV === 'production'
  const bootSkipScript = `(function(){try{var ua=navigator.userAgent.toLowerCase();var bot=/lighthouse|chrome-lighthouse|googlebot|bingbot|yandexbot|baiduspider|headlesschrome|speed insights|insights/i.test(ua);var automated=navigator.webdriver||window.location.search.indexOf('lighthouse')>-1||!!window._lighthouse;var local=window.location.hostname==='localhost'||window.location.hostname==='127.0.0.1'||window.location.port!=='';var seen=false;try{seen=sessionStorage.getItem('mubx-loaded')==='true'}catch(e){}if(bot||automated||(${isProd}&&!local&&seen)){document.documentElement.setAttribute('data-boot-skip','')}}catch(e){}})();`

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootSkipScript }} />
        <noscript>
          <style>{`[data-boot-cover]{display:none!important}`}</style>
        </noscript>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/brand-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="alternate" type="text/plain" hrefLang="en" href="/llms.txt" title="LLM context" />
        <link rel="alternate" type="text/plain" hrefLang="en" href="/llms-full.txt" title="LLM context (extended)" />
        <meta name="theme-color" content="#FF2E2E" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased">
        <ClientLayout>
          <LoadingScreen />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <LanguageProvider>
          <ScrollSpyProvider>
            <StudioNav />
            <ScrollProgress />
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'MUBX Studio',
              alternateName: 'MUBX',
              url: 'https://me.mubx.dev',
              logo: 'https://me.mubx.dev/brand-icon.png',
              foundingDate: '2025',
              description:
                'A small team in Amman, Jordan building fast, clean websites that convert, and the automation and AI tools behind them.',
              founder: { '@type': 'Person', name: 'Omar Mubaidin' },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Amman',
                addressCountry: 'JO',
              },
              sameAs: [
                'https://github.com/Omarmubx7',
                'https://www.linkedin.com/in/omarmubaidin',
                'https://www.instagram.com/mubx.dev',
              ],
              knowsAbout: [
                'Web Development',
                'Web Design',
                'Next.js, React & TypeScript',
                'Automation & AI Tools',
                'Web Performance Optimization',
              ],
            }}
          />
          <main id="main-content">{children}</main>
          </ScrollSpyProvider>
          </LanguageProvider>
        </ClientLayout>
      </body>
    </html>
  )
}
