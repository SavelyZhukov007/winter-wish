import type { Device, Point, PublishedTree, TreeSize } from '../types'
import { FIGMA_FILLED } from './tree'

/** Композиция «Home / Forest With Wish» из Figma — для превью экранов (Этап 2). */
const FIG: { size: TreeSize; pos: Record<Device, Point> }[] = [
  { size: 'large', pos: { desktop: { x: 286, y: 277 }, tablet: { x: 10, y: 350 }, mobile: { x: 167, y: 140 } } },
  { size: 'large', pos: { desktop: { x: 1101, y: 136 }, tablet: { x: 535, y: 145 }, mobile: { x: 0, y: 340 } } },
  { size: 'small', pos: { desktop: { x: 980, y: 403 }, tablet: { x: 665, y: 500 }, mobile: { x: 295, y: 365 } } },
  { size: 'medium', pos: { desktop: { x: 811, y: 542 }, tablet: { x: 410, y: 760 }, mobile: { x: 100, y: 585 } } },
  { size: 'large', pos: { desktop: { x: 404, y: 351 }, tablet: { x: 215, y: 500 }, mobile: { x: 172, y: 455 } } },
  { size: 'small', pos: { desktop: { x: 33, y: 459 }, tablet: { x: 20, y: 650 }, mobile: { x: 152, y: 340 } } },
]

export const FIGMA_DEMO_TREES: PublishedTree[] = FIG.map((f, i) => ({
  id: 'figma-' + i,
  size: f.size,
  ornaments: FIGMA_FILLED,
  topper: '✦',
  wish: i === 0 ? 'с новой годой!' : '',
  wishColor: 'red',
  createdAt: i,
  updatedAt: i,
  creatorId: 'figma',
  positions: f.pos,
  demo: true,
}))
