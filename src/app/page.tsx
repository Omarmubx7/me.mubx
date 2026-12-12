import StudioHero from '@/components/studio/StudioHero'
import ProblemBeat, { type BeatProps } from '@/components/studio/ProblemBeat'
import StudioProcess from '@/components/studio/StudioProcess'
import StudioClose from '@/components/studio/StudioClose'
import { projects } from '@/data/projects'

const byName = (name: string) => {
  const p = projects.find((x) => x.name === name)
  if (!p || !p.screenshot) throw new Error(`Missing project or screenshot: ${name}`)
  return p
}

const bridge = byName('HTU Bridge')
const mubxai = byName('MUBXAI')
const mubxbot = byName('MUBXbot')
const jordan = byName('Jordan FA')

const shown = (p: ReturnType<typeof byName>, wire: BeatProps['project']['wire']) => ({
  name: p.name,
  link: p.link,
  screenshot: p.screenshot!,
  wire,
})

// Scene order is the order of this list. Proof values come from each project's
// own data; replace with measured numbers once the live sites are audited.
const beats: BeatProps[] = [
  {
    id: 'bridge',
    index: '01 · Our first open-source project',
    pain: '“I want my AI to help me study, but it can’t see my course.”',
    fix: 'We hand it the whole course.',
    body: 'HTU Bridge is a browser extension that turns your HTU eLearning course into one file you can give to your own AI. The source code is being prepared for release.',
    proof: [
      { value: 'Free', label: 'Price' },
      { value: bridge.timeframe, label: 'Delivery' },
    ],
    project: shown(bridge, 'htubridge'),
  },
  {
    id: 'automate',
    index: '02 · Degree tracking',
    pain: '“What’s my GPA, and how many hours do I have left?”',
    fix: 'We track your whole degree.',
    body: 'MUBXAI keeps an HTU student’s courses, prerequisites, credit hours and GPA up to date, and shows how far graduation is.',
    proof: [
      { value: mubxai.metrics, label: 'Highlight' },
      { value: mubxai.timeframe, label: 'Delivery' },
    ],
    project: shown(mubxai, 'mubxai'),
  },
  {
    id: 'answers',
    index: '03 · Assistants',
    pain: '“People keep asking the same questions.”',
    fix: 'We let an assistant answer.',
    body: 'MUBXbot finds HTU instructors, their offices and their office hours in one chat, at any time of day.',
    proof: [
      { value: '24/7', label: 'Available' },
      { value: mubxbot.timeframe, label: 'Delivery' },
    ],
    project: shown(mubxbot, 'mubxbot'),
  },
  {
    id: 'convert',
    index: '04 · Football',
    pain: '“Jordan made its first World Cup. Where do I follow the team?”',
    fix: 'We put the Nashama on one site.',
    body: 'The squad, the coach, the kits, the road to qualification and the match schedule, built around Jordan’s historic debut.',
    proof: [
      { value: jordan.metrics, label: 'Moment' },
      { value: jordan.timeframe, label: 'Delivery' },
    ],
    project: shown(jordan, 'jordan'),
  },
]

export default function Home() {
  return (
    <>
      <StudioHero shipped={projects.length} />
      {beats.map((b) => (
        <ProblemBeat key={b.id} {...b} />
      ))}
      <StudioProcess />
      <StudioClose />
    </>
  )
}
