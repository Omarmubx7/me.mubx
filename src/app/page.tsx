import Achievement from '@/components/story/Achievement'
import Badge from '@/components/story/Badge'
import Bookshelf from '@/components/story/Bookshelf'
import Campus from '@/components/story/Campus'
import Gallery from '@/components/story/Gallery'
import Million from '@/components/story/Million'
import Now from '@/components/story/Now'
import SeventhGrade from '@/components/story/SeventhGrade'
import Split from '@/components/story/Split'
import United from '@/components/story/United'
import Wall from '@/components/story/Wall'

export default function Home() {
  return (
    <>
      <Wall />
      <Badge />
      <SeventhGrade />
      <United />
      <Million />
      <Split />
      <Campus />
      <Bookshelf />
      <Gallery />
      <Achievement />
      <Now />
    </>
  )
}
