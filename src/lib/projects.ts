import { Locale } from './dictionaries';

export interface Project {
    slug: string;
    title: string;
    description: string;
    tech: string[];
    links: { live: string; code?: string };
    logo: string;
    metrics: string;
    timeframe: string;
    verified_outcome?: string;
    screenshots?: string[];
    category: { en: string; icon: string; color: string };
    caseStudy: {
        problem: string;
        role: string;
        solution: string;
        outcome: string;
        caseStudyUrl?: string;
    }
}

const projectsList: Project[] = [
    {
        slug: 'qadumyweb',
        title: 'QadumyWeb',
        description: 'A dynamic portfolio website for Ahmad Al-Qaddomy, a Jordan-based marketer and content creator, featuring animated UI and seamless brand storytelling.',
        tech: ['Next.js', 'React', 'Tailwind', 'Framer Motion'],
        links: { live: 'https://qadumyweb.pages.dev/' },
        logo: '/images/qadumyweb-logo.png',
        metrics: '80+ Lighthouse',
        verified_outcome: 'Live & Active',
        timeframe: '1 Week',
        category: { en: 'Portfolio Website', icon: '🌐', color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20' },
        caseStudy: {
            problem: 'Lack of a professional, high-performance digital portfolio to showcase content creation, marketing campaigns, and event management work.',
            role: 'Full Stack Developer & Designer',
            solution: 'Built a modern portfolio with Next.js, featuring a hero section with stats, brand sliders, services, reel showcases, and a contact form.',
            outcome: 'A visually compelling digital presence that effectively communicates the brand identity and drives collaboration inquiries.',
        }
    },
    {
        slug: 'jordan-fa',
        title: 'Jordan FA',
        description: "A comprehensive website for the Jordan National Football Team's historic debut at the 2026 FIFA World Cup, featuring match schedules, squad profiles, kit collections, and team history.",
        tech: ['Next.js', 'React', 'Tailwind', 'Framer Motion'],
        links: { live: 'https://jordan-fa.pages.dev/' },
        logo: '/images/jordan-fa-logo.svg',
        metrics: 'Historic Debut',
        verified_outcome: 'Live & Active',
        timeframe: '2 weeks',
        category: { en: 'Sports Platform', icon: '⚽', color: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20' },
        caseStudy: {
            problem: "Lack of a dedicated, high-quality digital platform to celebrate and document Jordan's historic World Cup 2026 journey for fans worldwide.",
            role: 'Full Stack Developer',
            solution: 'Built a visually immersive Next.js site with dynamic match schedules, animated squad profiles, kit showcases, a historical timeline, and real-time group standings.',
            outcome: 'A complete digital platform that captures the emotion of Jordan\'s first-ever World Cup appearance, combining rich storytelling with live data.',
        }
    },
    {
        slug: 'men-only-show',
        title: 'Men Only Show',
        description: 'The first talk show for men in the Arab world. Discussing success, relationships, and personal growth.',
        tech: ['Next.js', 'React', 'Tailwind', 'Framer Motion'],
        links: { live: 'https://menonlyshow.pages.dev/' },
        logo: '/images/menonlyshow.webp',
        metrics: "Arab World's First",
        verified_outcome: 'Live Platform',
        timeframe: '1 Week',
        category: { en: 'Podcast Platform', icon: '🎙️', color: 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20' },
        caseStudy: {
            problem: 'Lack of a dedicated, high-performance digital platform for men\'s dialogue and personal growth in the Arab region.',
            role: 'Technical Consultant',
            solution: 'Developed a robust web platform to host content, guest profiles, and community resources with a focus on speed and accessibility.',
            outcome: 'Successfully established the region\'s first digital home for the show, reaching a massive audience across the Arab world.',
        }
    },
    {
        slug: 'mubxai',
        title: 'MUBXAI',
        description: 'A real-time GPA calculator and course tracking tool designed specifically for HTU students with local data persistence.',
        tech: ['Next.js', 'React', 'Tailwind', 'Framer Motion'],
        links: { live: 'https://ai.mubx.dev/' },
        logo: '/images/mubxai-light-logo.webp',
        metrics: 'Real-time GPA',
        verified_outcome: 'Integrated Tool',
        timeframe: '2 weeks',
        category: { en: 'Academic Tool', icon: '🎓', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
        caseStudy: {
            problem: 'Students needed a quick, private way to calculate their GPA and track their academic progress without logging into slow portals.',
            role: 'Full Stack Developer',
            solution: 'Built a client-side calculator with a premium UI that persists data locally, ensuring privacy and instant access.',
            outcome: 'A seamless integration into the student portal ecosystem, providing instant academic insights.',
        }
    },
    {
        slug: 'mubxbot',
        title: 'MUBXbot',
        description: 'An AI chat assistant for fast answers, lead support, and guided conversations on the MUBX ecosystem.',
        tech: ['Next.js', 'TypeScript', 'Tailwind', 'AI Integration'],
        links: { live: 'https://bot.mubx.dev/' },
        logo: '/images/mubxbot-logo.png',
        metrics: 'AI Assistant',
        verified_outcome: 'Live Product',
        timeframe: '5 days',
        category: { en: 'AI Assistant', icon: '🤖', color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20' },
        caseStudy: {
            problem: 'Visitors needed instant answers and clearer guidance without waiting for manual support responses.',
            role: 'AI Product Developer',
            solution: 'Built and deployed a branded AI assistant with a guided conversation flow and production-ready UI.',
            outcome: 'Improved response speed and made support interactions available 24/7 for users.',
        }
    },
    {
        slug: 'larpmax',
        title: 'Larpmax',
        description: 'My link tree - curated hub of every MUBX destination in one place.',
        tech: ['Next.js 15', 'React 19', 'Tailwind CSS v4', 'TypeScript', 'Cloudflare Workers', 'OpenNext', 'Better Auth', 'Groq', 'Drizzle'],
        links: { live: 'https://me.mubx.dev' },
        logo: '/images/larpmax-logo.png',
        metrics: 'Link Hub',
        verified_outcome: 'Link Tree',
        timeframe: 'Ongoing',
        category: { en: 'Link Tree', icon: '🔗', color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20' },
        caseStudy: {
            problem: 'Need a centralized hub to access all MUBX projects and social links in one place.',
            role: 'Full Stack Developer',
            solution: 'Built a link tree on Cloudflare Workers with OpenNext, serving as the central navigation hub for all MUBX projects and social profiles.',
            outcome: 'Centralized link tree at links.mubx.dev providing one-click access to all MUBX projects and social profiles.',
        }
    },
];

const projectsData: Record<Locale, Project[]> = {
    en: projectsList
};

export const getProjects = (lang?: Locale) => projectsData.en;
export const projects = projectsData.en; // Fallback for legacy imports