import type { PublishedTree, TreeDraft } from '../types'
import { placeTree } from '../utils/forest'
import { hashString, mulberry32, uid } from '../utils/rng'
import { ORNAMENTS, TREE_CAPACITY, TOPPERS } from '../config/tree'
import { ACCENTS } from '../config/design'

/**
 * Хранилище леса. Сейчас — localStorage (без бэкенда), интерфейс асинхронный,
 * чтобы позже заменить реализацию на Supabase (бесплатный тариф) без изменений в UI.
 */
const K = { forest: 'ww:forest:v1', draft: 'ww:draft:v1', creator: 'ww:creator', step: 'ww:step:v1', sound: 'ww:sound' }

export class OfflineError extends Error { constructor() { super('offline') } }
export class SaveError extends Error { constructor(m = 'save failed') { super(m) } }

const safeGet = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const safeSet = (k: string, v: string) => { try { localStorage.setItem(k, v); return true } catch { return false } }
const safeDel = (k: string) => { try { localStorage.removeItem(k) } catch { /* ignore */ } }

/** Токен создателя: только тот, кто посадил ёлку, может её редактировать (в этом браузере). */
export function creatorId(): string {
  let id = safeGet(K.creator)
  if (!id) { id = uid(); safeSet(K.creator, id) }
  return id
}

export function loadDraft(): TreeDraft | null {
  try { const v = safeGet(K.draft); return v ? (JSON.parse(v) as TreeDraft) : null } catch { return null }
}
export const saveDraft = (d: TreeDraft) => safeSet(K.draft, JSON.stringify(d))
export const clearDraft = () => safeDel(K.draft)

export const loadSound = () => safeGet(K.sound) !== 'off'
export const saveSound = (on: boolean) => safeSet(K.sound, on ? 'on' : 'off')

function readForest(): PublishedTree[] | null {
  try { const v = safeGet(K.forest); return v ? (JSON.parse(v) as PublishedTree[]) : null } catch { return null }
}

/** Демо-лес для пустого localStorage: несколько ёлок, рассаженных тем же алгоритмом. Помечены demo. */
function demoForest(): PublishedTree[] {
  const wishes = ['с новой годой!', 'мира и тепла', '', 'пусть сбудется', '', 'снега побольше', 'с новым годом!', '', 'обнимаю всех']
  const sizes = ['large', 'medium', 'small', 'large', 'small', 'medium', 'large', 'medium', 'small'] as const
  const rnd = mulberry32(hashString('winter-wish-demo'))
  const out: PublishedTree[] = []
  sizes.forEach((size, i) => {
    const cap = TREE_CAPACITY[size]
    const ornaments = Array.from({ length: cap }, () => ORNAMENTS[Math.floor(rnd() * ORNAMENTS.length)])
    const id = 'demo-' + i
    const { positions, group } = placeTree(out, size, id)
    out.push({
      id, size, ornaments, topper: TOPPERS[Math.floor(rnd() * 4)], wish: wishes[i],
      wishColor: ACCENTS[i % ACCENTS.length].key, createdAt: i, updatedAt: i, creatorId: 'demo', positions, group, demo: true,
    })
  })
  return out
}

export async function loadForest(): Promise<PublishedTree[]> {
  const f = readForest()
  if (f) return f
  const demo = demoForest()
  safeSet(K.forest, JSON.stringify(demo))
  return demo
}

export function canEdit(tree: PublishedTree | undefined): boolean {
  return !!tree && !tree.demo && tree.creatorId === creatorId()
}

/** Публикация / обновление. Идемпотентна по draft.id: повтор после ошибки не создаёт дубликат. */
export async function publishTree(draft: TreeDraft): Promise<PublishedTree> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new OfflineError()
  if (new URLSearchParams(location.search).get('simulate') === 'error') throw new SaveError('simulated')
  if (!draft.size) throw new SaveError('no size')
  const forest = readForest() ?? (await loadForest())
  const now = Date.now()
  const me = creatorId()
  const base = {
    size: draft.size,
    ornaments: draft.ornaments.slice(0, TREE_CAPACITY[draft.size]),
    topper: draft.topper && draft.topper !== ' ' ? draft.topper : draft.topper === ' ' ? ' ' : null,
    wish: draft.wish.trim(),
    wishColor: draft.wishColor ?? 'red',
  } as const
  let tree: PublishedTree
  const targetId = draft.editingId ?? draft.id
  const idx = forest.findIndex((t) => t.id === targetId)
  if (idx >= 0) {
    const old = forest[idx]
    if (old.creatorId !== me) throw new SaveError('not creator')
    // координаты не пересчитываются; если сменился размер — рамка растёт от того же угла
    tree = { ...old, ...base, updatedAt: now }
    forest[idx] = tree
  } else {
    const { positions, group } = placeTree(forest, draft.size, draft.id)
    tree = { id: draft.id, ...base, createdAt: now, updatedAt: now, creatorId: me, positions, group }
    forest.push(tree)
  }
  if (!safeSet(K.forest, JSON.stringify(forest))) throw new SaveError('storage write failed')
  return tree
}
