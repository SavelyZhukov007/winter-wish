import type { TreeSize } from '../types'

/** Число строк с украшениями: Small 1+3, Medium 1+3+5, Large 1+3+5+7+9+11. */
export const TREE_ROWS: Record<TreeSize, number> = { small: 2, medium: 3, large: 6 }
export const TREE_CAPACITY: Record<TreeSize, number> = { small: 4, medium: 9, large: 36 }
export const TREE_SIZES: TreeSize[] = ['small', 'medium', 'large']
export const SIZE_LABEL: Record<TreeSize, string> = { small: 'маленькая', medium: 'средняя', large: 'большая' }

export const ORNAMENTS = ['#', 'o', '.', '*', '•', ' '] as const
export const TOPPERS = ['✦', '•', '*', '§', ' '] as const
export const TOPPER_PLACEHOLDER = '.'
export const WISH_MAX = 27

/** Демонстрационное заполнение из Figma (Christmas tree / Filled). */
export const FIGMA_FILLED: string[] = Array.from(['#', 'o.#', '#*o##', '##.####', 'o###* ###', '###########'].join(''))
