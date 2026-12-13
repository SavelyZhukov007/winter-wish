import type { Device, Point, PublishedTree, TreeSize } from '../types'
import { FRAME, TREE_METRICS } from '../config/design'
import { hashString, mulberry32 } from './rng'

/**
 * Алгоритм леса (спецификация, раздел «Лес»):
 * - стартовая высота 2000px, лес растёт вниз;
 * - группы по 2–5 ёлок, 75% ёлок в группах, 25% — одиночные;
 * - перекрытие внутри группы 10–20%, максимум 25% с любой ёлкой;
 * - новые ёлки — в нижней активной зоне, координаты уже стоящих не меняются.
 * Позиции считаются один раз при публикации — для каждой базовой ширины (1440/768/390) — и сохраняются.
 */
export const FOREST_MIN_HEIGHT = 2000
const TOP_MIN: Record<Device, number> = { desktop: 120, tablet: 140, mobile: 140 }
const BAND = 520
const BOTTOM_PAD: Record<Device, number> = { desktop: 160, tablet: 160, mobile: 140 }
const DEVICES: Device[] = ['desktop', 'tablet', 'mobile']

type Box = { x: number; y: number; w: number; h: number }
const boxOf = (d: Device, size: TreeSize, p: Point): Box => ({ ...p, w: TREE_METRICS[d].box[size].w, h: TREE_METRICS[d].box[size].h })

/** Доля перекрытия: площадь пересечения / площадь меньшей ёлки. */
export function overlap(a: Box, b: Box): number {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)
  if (w <= 0 || h <= 0) return 0
  return (w * h) / Math.min(a.w * a.h, b.w * b.h)
}

export function forestHeight(trees: PublishedTree[], d: Device): number {
  let bottom = 0
  for (const t of trees) bottom = Math.max(bottom, t.positions[d].y + TREE_METRICS[d].box[t.size].h)
  return Math.max(FOREST_MIN_HEIGHT, bottom + BOTTOM_PAD[d])
}

/** Решение о группе: одно для всех устройств. */
export function chooseGroup(existing: PublishedTree[], seed: string): string | null {
  const rnd = mulberry32(hashString(seed + ':group'))
  if (rnd() >= 0.75) return null // 25% одиночные
  const last = [...existing].filter((t) => t.group).sort((a, b) => b.createdAt - a.createdAt)[0]
  if (last?.group) {
    const members = existing.filter((t) => t.group === last.group).length
    const target = 2 + (hashString(last.group) % 4) // размер группы 2–5
    if (members < target) return last.group
  }
  return 'g-' + seed
}

function placeOn(d: Device, existing: PublishedTree[], size: TreeSize, group: string | null, seed: string): Point {
  const rnd = mulberry32(hashString(seed + ':' + d))
  const fr = FRAME[d]
  const { w, h } = TREE_METRICS[d].box[size]
  const boxes = existing.map((t) => ({ t, b: boxOf(d, t.size, t.positions[d]) }))
  const maxBottom = boxes.reduce((m, x) => Math.max(m, x.b.y + x.b.h), TOP_MIN[d] + h)
  const bandTop = Math.max(TOP_MIN[d], maxBottom - BAND)
  const minX = fr.inset
  const maxX = fr.w - fr.inset - w
  const clampX = (x: number) => Math.round(Math.min(maxX, Math.max(minX, x)))
  const worst = (b: Box) => boxes.reduce((m, x) => Math.max(m, overlap(b, x.b)), 0)

  const mates = group ? boxes.filter((x) => x.t.group === group) : []
  if (mates.length) {
    for (let i = 0; i < 160; i++) {
      const a = mates[Math.floor(rnd() * mates.length)].b
      const cand: Box = { x: clampX(a.x + (rnd() * 2 - 1) * (a.w * 0.6 + w * 0.6)), y: Math.round(Math.max(bandTop, a.y + (rnd() * 2 - 1) * h * 0.5)), w, h }
      const withMates = mates.reduce((m, x) => Math.max(m, overlap(cand, x.b)), 0)
      if (withMates >= 0.1 && withMates <= 0.2 && worst(cand) <= 0.25) return { x: cand.x, y: cand.y }
    }
  }
  // одиночная ёлка или первая в группе: свободное место в нижней зоне
  let best: Box | null = null
  let bestScore = Infinity
  for (let i = 0; i < 120; i++) {
    const cand: Box = { x: clampX(minX + rnd() * (maxX - minX)), y: Math.round(bandTop + rnd() * (maxBottom - bandTop + 160)), w, h }
    const o = worst(cand)
    const score = o * 10 + (cand.y - bandTop) / 2000
    if (o === 0) return { x: cand.x, y: cand.y }
    if (score < bestScore) { best = cand; bestScore = score }
  }
  if (best && worst(best) <= 0.25) return { x: best.x, y: best.y }
  return { x: clampX(minX + rnd() * (maxX - minX)), y: maxBottom + 24 }
}

export function placeTree(existing: PublishedTree[], size: TreeSize, seed: string): { positions: Record<Device, Point>; group: string | null } {
  const group = chooseGroup(existing, seed)
  const positions = {} as Record<Device, Point>
  for (const d of DEVICES) positions[d] = placeOn(d, existing, size, group, seed)
  return { positions, group }
}
