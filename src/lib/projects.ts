/**
 * The only project list on this site. The campus chapter, the gallery, the
 * "no longer online" list and the bookshelf all read from here.
 *
 * To bring a project back, set its `status` to 'live' and check its `url`.
 * The shelf counts every entry that lists a tool in `tech`, so only list
 * tools that are really in that project's code.
 */
export type ProjectStatus = 'live' | 'offline'
export type ProjectKind = 'campus' | 'gallery' | 'site' | 'coursework'

export interface Project {
  slug: string
  name: string
  kind: ProjectKind
  status: ProjectStatus
  url?: string
  /** One or two sentences in Omar's voice. */
  line: string
  image?: string
  tech: string[]
}

export const projects: Project[] = [
  {
    slug: 'mubxbot',
    name: 'MUBXbot',
    kind: 'campus',
    status: 'live',
    url: 'https://bot.mubx.dev',
    line: 'Type an instructor’s name and it answers with their office, email and office hours. Built for HTU’s School of Computing and Informatics.',
    image: '/images/work/mubxbot.webp',
    tech: ['Next.js', 'React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Python', 'Cloudflare', 'GitHub'],
  },
  {
    slug: 'mubxai',
    name: 'MUBXAI',
    kind: 'campus',
    status: 'live',
    url: 'https://ai.mubx.dev',
    line: 'A free GPA calculator and course tracker for HTU students.',
    image: '/images/work/mubxai.webp',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Prisma', 'Groq', 'Cloudflare', 'GitHub'],
  },
  {
    slug: 'courselens',
    name: 'CourseLens',
    kind: 'campus',
    status: 'live',
    url: 'https://courselens.mubx.dev',
    line: 'A browser extension that lets your AI see your Moodle course: pages, files and video transcripts, then a tutor brief. Tested at HTU, the University of Jordan and Zarqa University.',
    image: '/images/work/courselens.webp',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'GSAP', 'Cloudflare', 'GitHub'],
  },
  {
    slug: 'qadumyweb',
    name: 'QadumyWeb',
    kind: 'gallery',
    status: 'live',
    url: 'https://qadumyweb.pages.dev',
    line: 'A portfolio for Ahmad Al-Qaddomy, a marketer and content creator in Jordan.',
    image: '/images/work/qadumyweb.webp',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare', 'GitHub'],
  },
  {
    slug: 'jordan-fa',
    name: 'Jordan FA',
    kind: 'gallery',
    status: 'live',
    url: 'https://jordan-fa.pages.dev',
    line: 'Jordan’s first World Cup needed a page. Fixtures, squad, kits and the road to 2026.',
    image: '/images/work/jordan-fa.webp',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare', 'GitHub'],
  },
  {
    slug: 'porsche-noir',
    name: 'Porsche Noir',
    kind: 'gallery',
    status: 'live',
    url: 'https://911-legacy.pages.dev',
    line: 'One for me. Sixty years of the 911, in 3D, in a single scroll.',
    image: '/images/work/porsche-noir.webp',
    tech: ['Three.js', 'GSAP', 'JavaScript', 'HTML5', 'CSS3', 'Cloudflare', 'GitHub'],
  },
  {
    slug: 'the-glorious-page',
    name: 'The Glorious Page',
    kind: 'gallery',
    status: 'live',
    url: 'https://majdlinktree.pages.dev',
    line: 'A link page for Majd, a filmmaker and food photographer in Amman.',
    image: '/images/work/the-glorious-page.webp',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare', 'GitHub'],
  },
  {
    slug: 'men-only-show',
    name: 'Men Only Show',
    kind: 'gallery',
    // menonlyshow.pages.dev returned 404 on 11 Dec 2026. Flip to 'live' once it loads.
    status: 'offline',
    url: 'https://menonlyshow.pages.dev',
    line: 'The home of an Arabic talk show for men.',
    image: '/images/work/men-only-show.webp',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Cloudflare', 'GitHub'],
  },
  {
    slug: 'trujo',
    name: 'TruJO',
    kind: 'gallery',
    status: 'offline',
    line: 'A travel guide that checks what AI says about Jordan.',
    tech: ['Python', 'FastAPI', 'React', 'JavaScript', 'Tailwind CSS', 'Groq', 'GitHub'],
  },
  {
    slug: 'blob-jo',
    name: 'BloB.JO',
    kind: 'gallery',
    status: 'offline',
    line: 'A print-on-demand shop.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Prisma', 'GitHub'],
  },
  {
    slug: 'vynex-media',
    name: 'Vynex Media',
    kind: 'gallery',
    status: 'offline',
    line: 'A site for a media agency.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'GitHub'],
  },
  {
    slug: 'aqabwi',
    name: 'Aqabwi',
    kind: 'gallery',
    status: 'offline',
    line: 'A photographer’s portfolio.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GitHub'],
  },
  {
    slug: 'htu-martial-arts',
    name: 'HTU Martial Arts',
    kind: 'gallery',
    status: 'offline',
    line: 'A membership system for the university club.',
    tech: ['PHP', 'JavaScript', 'HTML5', 'CSS3', 'GitHub'],
  },
  {
    slug: 'degree-plan',
    name: 'Degree Plan System',
    kind: 'coursework',
    status: 'offline',
    line: 'A data structures assignment at HTU.',
    tech: ['Java', 'GitHub'],
  },
  {
    slug: 'mubx-dev',
    name: 'mubx.dev',
    kind: 'site',
    status: 'live',
    url: 'https://mubx.dev',
    line: 'The studio’s site.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Three.js', 'Cloudflare', 'GitHub'],
  },
  {
    slug: 'me-mubx-dev',
    name: 'This page',
    kind: 'site',
    status: 'live',
    url: 'https://me.mubx.dev',
    line: 'The one you’re reading.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Three.js', 'Cloudflare', 'GitHub'],
  },
]

export const campusProjects = projects.filter((p) => p.kind === 'campus' && p.status === 'live')

/** The wall: personal and client work first, then the campus tools. */
export const galleryProjects = [
  ...projects.filter((p) => p.kind === 'gallery' && p.status === 'live'),
  ...campusProjects,
]

export const offlineProjects = projects.filter((p) => p.kind === 'gallery' && p.status === 'offline')

export const projectsUsing = (tool: string) => projects.filter((p) => p.tech.includes(tool))
