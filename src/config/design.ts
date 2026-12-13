import type { AccentKey, Device, TreeSize } from '../types'

/** Значения из Figma «НГ сайт» (см. DESIGN_SYSTEM.md). */
export const FRAME: Record<Device, { w: number; h: number; inset: number; headerH: number }> = {
  desktop: { w: 1440, h: 900, inset: 48, headerH: 220 },
  tablet: { w: 768, h: 1024, inset: 36, headerH: 180 },
  mobile: { w: 390, h: 844, inset: 24, headerH: 132 },
}

export const ACCENTS: { key: AccentKey; label: string; hex: string }[] = [
  { key: 'red', label: 'красный', hex: '#d21801' },
  { key: 'yellow', label: 'жёлтый', hex: '#ede909' },
  { key: 'blue', label: 'синий', hex: '#0c0be2' },
  { key: 'blueLight', label: 'голубой', hex: '#0ad0ed' },
  { key: 'gray', label: 'серый', hex: '#313131' },
]
export const accentHex = (k: AccentKey | null | undefined) => ACCENTS.find((a) => a.key === k)?.hex ?? '#000000'

interface TreeBox { w: number; h: number; dy: number }
export interface TreeMetrics {
  fontSize: number
  lineHeight: number
  charW: number
  box: Record<TreeSize, TreeBox>
  indicator: Record<TreeSize, { x: number; y: number; w: number }>
}
const DESKTOP_TREE: TreeMetrics = {
  fontSize: 28,
  lineHeight: 37,
  charW: 16.8,
  box: { small: { w: 85, h: 126, dy: -22 }, medium: { w: 118, h: 161, dy: -24 }, large: { w: 218, h: 282, dy: -14 } },
  indicator: { small: { x: 2, y: 133, w: 81 }, medium: { x: 9, y: 168, w: 100 }, large: { x: 59, y: 289, w: 100 } },
}
export const TREE_METRICS: Record<Device, TreeMetrics> = {
  desktop: DESKTOP_TREE,
  tablet: DESKTOP_TREE,
  mobile: {
    fontSize: 20,
    lineHeight: 26,
    charW: 12,
    box: { small: { w: 66, h: 101, dy: -3 }, medium: { w: 85, h: 130, dy: 0 }, large: { w: 157, h: 210, dy: 0 } },
    indicator: { small: { x: -7, y: 107, w: 81 }, medium: { x: -7, y: 136, w: 100 }, large: { x: 29, y: 222, w: 100 } },
  },
}

/** Декор «stars» в шапке Desktop (узел 70:749), координаты внутри шапки. */
export const HEADER_STARS: { c: string; x: number; y: number; small?: boolean }[] = [
  { c: '.', x: 553, y: -14, small: true }, { c: '.', x: 611.69, y: 38.47, small: true }, { c: '.', x: 689, y: 128, small: true },
  { c: '.', x: 634, y: 83, small: true }, { c: '.', x: 695.89, y: 38.47, small: true }, { c: '.', x: 749.69, y: 15.08, small: true },
  { c: '.', x: 534.5, y: 125.8, small: true }, { c: '.', x: 575, y: 26, small: true }, { c: '.', x: 556, y: 9, small: true },
  { c: '.', x: 681.08, y: 177.25, small: true },
  { c: '·', x: 308, y: 131 }, { c: '·', x: 401, y: 17 }, { c: '·', x: 147, y: 133 }, { c: '·', x: 181, y: 152 },
  { c: '·', x: 181, y: 107 }, { c: '·', x: 39, y: 152 }, { c: '·', x: 820, y: 128 }, { c: '·', x: 915, y: 29 },
  { c: '·', x: 1047, y: 149 }, { c: '·', x: 967, y: 117 }, { c: '·', x: 1197, y: -11 }, { c: '·', x: 1324, y: 135 },
  { c: '·', x: 1411, y: 75 },
  { c: '⋆', x: 231, y: 12 }, { c: '⋆', x: 267, y: 165 }, { c: '⋆', x: 10, y: 21 }, { c: '⋆', x: 423, y: 165 },
  { c: '⋆', x: 1091, y: 18 }, { c: '⋆', x: 1246, y: 187 }, { c: '⋆', x: 1410, y: 175 }, { c: '⋆', x: 1391, y: 142 },
]

/** Пожелание рядом с ёлкой: смещение баннера по вертикали (доля высоты ёлки), из Home/Forest With Wish. */
export const WISH_BANNER_RATIO: Record<Device, number> = { desktop: 157 / 282, tablet: 13 / 282, mobile: 99 / 210 }
