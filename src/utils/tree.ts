import type { TreeSize } from '../types'
import { TOPPER_PLACEHOLDER, TREE_CAPACITY, TREE_ROWS } from '../config/tree'

export interface TreeLine { indent: number; body: string }

/** Строки ASCII-ёлки ровно как в компоненте Figma «Christmas tree». */
export function treeLines(size: TreeSize, ornaments: string[], topper: string | null): TreeLine[] {
  const rows = TREE_ROWS[size]
  const cap = TREE_CAPACITY[size]
  const orn = ornaments.slice(0, cap)
  const lines: TreeLine[] = [{ indent: rows, body: topper ?? TOPPER_PLACEHOLDER }]
  let idx = 0
  for (let i = 1; i <= rows; i++) {
    const slots = 2 * i - 1
    let mid = ''
    for (let s = 0; s < slots; s++) mid += orn[idx++] ?? ' '
    lines.push({ indent: rows - i, body: '/' + mid + '\\' })
  }
  lines.push({ indent: rows - 1, body: '| |' })
  return lines
}

export const treeText = (size: TreeSize, ornaments: string[], topper: string | null) =>
  treeLines(size, ornaments, topper).map((l) => ' '.repeat(l.indent) + l.body).join('\n')
