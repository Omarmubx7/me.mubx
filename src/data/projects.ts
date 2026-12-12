export interface Project {
  index: number
  name: string
  slug: string
  category: string[]
  description: string
  longDescription: string
  stack: string[]
  link: string
  github?: string
  logo: string
  screenshot?: string
  metrics: string
  timeframe: string
  outcome: string
  problem: string
  role: string
}

export const projects: Project[] = [
  {
    index: 1,
    name: 'QadumyWeb',
    slug: 'qadumyweb',
    category: ['Web', 'Portfolio'],
    description: 'Dynamic portfolio for a Jordan-based marketer with animated UI.',
    longDescription: 'A dynamic portfolio website for Ahmad Al-Qaddomy, a Jordan-based marketer and content creator, featuring animated UI, brand sliders, and seamless brand storytelling.',
    stack: ['Next.js', 'React', 'Tailwind', 'Framer Motion'],
    link: 'https://qadumyweb.pages.dev/',
    logo: '/images/qadumyweb-logo.png',
    screenshot: '/images/projects/qadumyweb.png',
    metrics: '80+ Lighthouse',
    timeframe: '1 Week',
    outcome: 'A visually compelling digital presence driving collaboration inquiries.',
    problem: 'Lack of a professional digital portfolio for content creation work.',
    role: 'Full Stack Developer & Designer',
  },
  {
    index: 3,
    name: 'Jordan FA',
    slug: 'jordan-fa',
    category: ['Web', 'Sports'],
    description: "Jordan National Team's historic World Cup 2026 debut match schedules, squad, kits & journey.",
    longDescription: "A comprehensive website for the Jordan National Football Team's historic debut at the 2026 FIFA World Cup. Featuring match schedules, squad profiles, kit collections, team history timeline, and real-time group standings.",
    stack: ['Next.js', 'React', 'Tailwind', 'Framer Motion'],
    link: 'https://jordan-fa.pages.dev/',
    logo: '/images/jordan-fa-logo.svg',
    screenshot: '/images/projects/jordan-fav3.png',
    metrics: 'Historic Debut',
    timeframe: '2 weeks',
    outcome: 'A complete digital platform celebrating Jordan\'s first-ever World Cup appearance with rich storytelling and real-time data.',
    problem: "Lack of a dedicated, high-quality digital platform to celebrate and document Jordan's historic World Cup 2026 journey.",
    role: 'Full Stack Developer',
  },
  {
    index: 4,
    name: 'Men Only Show',
    slug: 'men-only-show',
    category: ['Web', 'Media'],
    description: 'First talk show for men in the Arab world digital platform for growth.',
    longDescription: 'The first talk show for men in the Arab world. Discussing success, relationships, and personal growth. Reaching a massive audience across the Arab world.',
    stack: ['Next.js', 'React', 'Tailwind', 'Framer Motion'],
    link: 'https://menonlyshow.pages.dev/',
    logo: '/images/menonlyshow.webp',
    screenshot: '/images/projects/men-only-show.png',
    metrics: "Arab World's First",
    timeframe: '1 Week',
    outcome: "Successfully established the region's first digital home for the show.",
    problem: "Lack of a dedicated platform for men's dialogue and personal growth in the Arab region.",
    role: 'Technical Consultant',
  },
  {
    index: 5,
    name: 'Larpmax',
    slug: 'larpmax',
    category: ['AI', 'Platform'],
    description: 'AI-powered engagement platform with real-time conversation and auth built on Cloudflare Workers.',
    longDescription: 'Larpmax is a Next.js AI platform built on Cloudflare Workers with OpenNext, featuring real-time AI conversations via Groq, Better Auth authentication, and Drizzle ORM with Neon serverless. Built for scalable, low-latency AI interactions at the edge.',
    stack: ['Next.js 15', 'React 19', 'Tailwind CSS v4', 'TypeScript', 'Cloudflare Workers', 'OpenNext', 'Better Auth', 'Groq', 'Drizzle'],
    link: 'https://larpmax.24110213.workers.dev/',
    logo: '/images/larpmax-logo.png',
    metrics: 'Edge-first AI',
    timeframe: 'Ongoing',
    outcome: 'A production-ready AI engagement platform running on Cloudflare Workers with edge authentication.',
    problem: 'AI platforms need low-latency edge execution and unified auth without managing traditional servers.',
    role: 'Full Stack Developer',
  },
  {
    index: 6,
    name: 'MUBXAI',
    slug: 'mubxai',
    category: ['AI', 'Academic'],
    description: 'Real-time GPA calculator and course tracking tool for HTU students.',
    longDescription: 'A real-time GPA calculator and course tracking tool designed specifically for HTU students with local data persistence. Seamless integration into the student portal ecosystem.',
    stack: ['Next.js', 'React', 'Tailwind', 'Framer Motion'],
    link: 'https://ai.mubx.dev/',
    logo: '/images/mubxai-light-logo.webp',
    screenshot: '/images/projects/mubxai.png',
    metrics: 'Real-time GPA',
    timeframe: '2 weeks',
    outcome: 'Students can now calculate GPA instantly without logging into slow portals.',
    problem: 'Students needed a quick, private way to calculate GPA without slow portal logins.',
    role: 'Full Stack Developer',
  },
  {
    index: 7,
    name: 'MUBXbot',
    slug: 'mubxbot',
    category: ['AI', 'Chat'],
    description: 'AI chat assistant for instant answers across the MUBX ecosystem.',
    longDescription: 'An AI chat assistant for fast answers, lead support, and guided conversations on the MUBX ecosystem. Built and deployed with a branded conversation flow.',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'OpenAI'],
    link: 'https://bot.mubx.dev/',
    logo: '/images/mubxbot-logo.png',
    screenshot: '/images/projects/mubxbot.png',
    metrics: '24/7 Support',
    timeframe: '5 days',
    outcome: 'Improved response speed with 24/7 AI-powered support.',
    problem: 'Visitors needed instant answers without waiting for manual support.',
    role: 'AI Product Developer',
  },
  {
    index: 8,
    name: 'HTU Bridge',
    slug: 'htu-bridge',
    category: ['Extension', 'Open Source'],
    description: 'Free browser extension that turns an HTU eLearning course into one study file for your own AI.',
    longDescription: 'A free browser extension that reads an HTU eLearning course in your own signed-in browser and turns lectures, documents and grading criteria into one study file for the AI you already use. Nothing is uploaded.',
    stack: ['JavaScript', 'Manifest V3', 'pdf.js', 'Vite'],
    link: 'https://bridge.mubx.dev/',
    logo: '/images/htu-bridge-logo.png',
    screenshot: '/images/projects/htu-bridge.png',
    metrics: 'Open source',
    timeframe: '1 Week',
    outcome: 'One file holds a whole course, ready for a student\'s own AI.',
    problem: 'Course material is spread across dozens of pages and files.',
    role: 'Product Design & Development',
  },
]
