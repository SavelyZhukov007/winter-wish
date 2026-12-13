export type Device = 'desktop' | 'tablet' | 'mobile'
export type TreeSize = 'small' | 'medium' | 'large'
export type AccentKey = 'red' | 'yellow' | 'blue' | 'blueLight' | 'gray'
export type Step = 'home' | 'size' | 'decorate' | 'star' | 'wish' | 'success' | 'error' | 'offline'

export interface Point { x: number; y: number }

export interface TreeDraft {
  id: string
  size: TreeSize | null
  ornaments: string[]
  topper: string | null
  wish: string
  wishColor: AccentKey | null
  editingId?: string | null
}

export interface PublishedTree {
  id: string
  size: TreeSize
  ornaments: string[]
  topper: string | null
  wish: string
  wishColor: AccentKey
  createdAt: number
  updatedAt: number
  creatorId: string
  positions: Record<Device, Point>
  /** id группы (2–5 ёлок) или null для одиночной */
  group?: string | null
  demo?: boolean
}
