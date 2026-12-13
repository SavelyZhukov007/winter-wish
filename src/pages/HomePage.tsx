import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import type { Device, PublishedTree } from '../types'
import { AsciiTree } from '../components/AsciiTree'
import { Button } from '../components/Button'
import { Header } from '../components/Header'
import { COPY } from '../config/copy'
import { FRAME, TREE_METRICS, WISH_BANNER_RATIO, accentHex } from '../config/design'
import { graphemeCount, isBlank } from '../utils/graphemes'

type Props = {
  device: Device
  viewportWidth: number
  trees: PublishedTree[]
  height: number
  activeId: string | null
  onActivate: (id: string | null) => void
  onAdd: () => void
  headerRight?: ReactNode
  scrollToId?: string | null
}

/** Перевод сохранённых координат базового макета в текущую ширину экрана. */
function placeX(device: Device, vw: number, x: number, w: number) {
  const f = FRAME[device]
  const effW = device === 'desktop' ? Math.min(vw, f.w) : vw
  const offset = (vw - effW) / 2
  const span = f.w - 2 * f.inset - w
  const effSpan = Math.max(0, effW - 2 * f.inset - w)
  const k = span > 0 ? effSpan / span : 1
  return Math.round(offset + f.inset + (x - f.inset) * k)
}

export function HomePage({ device, viewportWidth, trees, height, activeId, onActivate, onAdd, headerRight, scrollToId }: Props) {
  const m = TREE_METRICS[device]
  const headerH = FRAME[device].headerH
  const ref = useRef<HTMLDivElement>(null)

  const placed = useMemo(() => {
    return trees
      .map((t) => {
        const box = m.box[t.size]
        const p = t.positions[device]
        return { t, box, left: placeX(device, viewportWidth, p.x, box.w), top: p.y }
      })
      .sort((a, b) => a.top + a.box.h - (b.top + b.box.h))
  }, [trees, device, viewportWidth, m])

  useEffect(() => {
    if (!scrollToId) return
    const p = placed.find((x) => x.t.id === scrollToId)
    if (p) window.scrollTo({ top: Math.max(0, p.top - 160), behavior: 'instant' as ScrollBehavior })
  }, [scrollToId, placed])

  const active = placed.find((p) => p.t.id === activeId) ?? null
  const banner = useMemo(() => {
    if (!active || isBlank(active.t.wish)) return null
    const charW = device === 'mobile' ? 12 : 19.2
    const bw = Math.round((graphemeCount(active.t.wish) + 4) * charW + 16)
    const center = active.left + active.box.w / 2
    const left = Math.max(16, Math.min(viewportWidth - 16 - bw, Math.round(center - bw / 2)))
    const top = Math.round(active.top + active.box.h * WISH_BANNER_RATIO[device])
    return { left, top, text: '[ ' + active.t.wish.trim() + ' ]', color: accentHex(active.t.wishColor) }
  }, [active, device, viewportWidth])

  return (
    <div className="forest" ref={ref} style={{ height }} onPointerDown={(e) => {
      if (!(e.target as HTMLElement).closest('.forest-tree')) onActivate(null)
    }}>
      <Header device={device} />
      <div className="forest__header-ui"><div className="header__right">{headerRight}</div></div>
      {placed.map(({ t, box, left, top }, i) => {
        const wish = isBlank(t.wish) ? 'без пожелания' : 'пожелание: ' + t.wish
        return (
          <button
            key={t.id}
            type="button"
            className="forest-tree"
            data-tree-id={t.id}
            style={{ left, top, width: box.w, height: box.h, zIndex: t.id === activeId ? 2000 : 10 + i }}
            aria-label={'Ёлка, ' + wish}
            onMouseEnter={() => onActivate(t.id)}
            onMouseLeave={() => onActivate(null)}
            onFocus={() => onActivate(t.id)}
            onBlur={() => onActivate(null)}
            onClick={() => onActivate(t.id === activeId && device !== 'desktop' ? null : t.id)}
          >
            <AsciiTree size={t.size} ornaments={t.ornaments} topper={t.topper} device={device} masked invertTop={Math.max(0, headerH - top)} />
          </button>
        )
      })}
      {banner && (
        <div className="wish-banner" style={{ left: banner.left, top: banner.top, color: banner.color }} aria-hidden="true">{banner.text}</div>
      )}
      <Button label={COPY.add} className="add-tree" onClick={onAdd} />
    </div>
  )
}
