import { projectsUsing } from '@/lib/projects'
import { techLogos } from './techLogos'

export type Cover = 'paper' | 'ink'

/** Shelf order, left to right. Only tools Omar really works with. */
const shelf: { name: string; cover: Cover }[] = [
  { name: 'HTML5', cover: 'paper' },
  { name: 'CSS3', cover: 'ink' },
  { name: 'JavaScript', cover: 'ink' },
  { name: 'React', cover: 'ink' },
  { name: 'TypeScript', cover: 'paper' },
  { name: 'Next.js', cover: 'ink' },
  { name: 'Tailwind CSS', cover: 'paper' },
  { name: 'Three.js', cover: 'paper' },
  { name: 'GSAP', cover: 'ink' },
  { name: 'Figma', cover: 'paper' },
  { name: 'Node.js', cover: 'ink' },
  { name: 'Python', cover: 'paper' },
  { name: 'FastAPI', cover: 'ink' },
  { name: 'Java', cover: 'paper' },
  { name: 'PHP', cover: 'paper' },
  { name: 'PostgreSQL', cover: 'paper' },
  { name: 'Prisma', cover: 'paper' },
  { name: 'Groq', cover: 'ink' },
  { name: 'Claude AI', cover: 'paper' },
  { name: 'Cloudflare', cover: 'paper' },
  { name: 'GitHub', cover: 'ink' },
]

export const books = shelf.map((b) => ({
  ...b,
  logo: techLogos[b.name],
  projects: projectsUsing(b.name),
}))

export type Book = (typeof books)[number]
