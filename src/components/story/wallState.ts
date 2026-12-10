import { onProgress } from '@/hooks/useScrollStory'

/** How much of the screen the red wall covers, 0 to 1. Any chapter can ask. */
const asks = new Map<string, number>()

export const setWall = (id: string, cover: number) => {
  asks.set(id, cover)
}

export const wallCover = () => Math.max(0, ...asks.values())

/** Draws the wall shut over the end of one chapter and opens it onto `el`. */
export function wallOpensOnto(el: Element, id: string) {
  return onProgress(
    el,
    (p) => setWall(id, p < 0.4 ? p / 0.4 : p < 0.52 ? 1 : 1 - (p - 0.52) / 0.48),
    'top 115%',
    'top -55%',
  )
}

/** Draws the wall shut and leaves it shut. */
export function wallClosesOnto(el: Element, id: string) {
  return onProgress(el, (p) => setWall(id, p), 'top 110%', 'top 10%')
}
