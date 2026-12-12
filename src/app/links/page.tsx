import type { Metadata } from 'next'
import { siteConfig } from '@/config/seo'

const title = 'Omar Mubaidin | Links'
const description = 'Where to find Omar Mubaidin: Instagram, LinkedIn, GitHub, email and the MUBX studio.'
const url = `${siteConfig.url}/links`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: 'Omar Mubaidin', type: 'profile', images: [siteConfig.ogImage], locale: 'en_US' },
  twitter: { card: 'summary_large_image', title, description, creator: '@omarmubx', images: [siteConfig.ogImage] },
}

const links: { label: string; href: string; out?: boolean; download?: string }[] = [
  { label: 'My story', href: '/' },
  { label: 'MUBX, the studio', href: siteConfig.links.company },
  { label: 'Instagram', href: siteConfig.links.instagram, out: true },
  { label: 'LinkedIn', href: siteConfig.links.linkedin, out: true },
  { label: 'GitHub', href: siteConfig.links.github, out: true },
  { label: 'Email', href: `mailto:${siteConfig.author.email}` },
  { label: 'CV', href: '/Omar-Mubaidin.pdf', download: 'Omar-Mubaidin.pdf' },
]

export default function LinksPage() {
  return (
    <div className="links">
      <img className="links-pic" src="/omarmub.webp" width={1600} height={2133} alt="Omar Mubaidin" />
      <div>
        <h1>Omar Mubaidin</h1>
        <ul>
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} download={l.download} {...(l.out ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
