import type { CSSProperties } from 'react'
import type { Device, TreeSize } from '../types'
import { TREE_METRICS } from '../config/design'
import { treeLines } from '../utils/tree'

type Props = {
  size: TreeSize
  ornaments: string[]
  topper: string | null
  device: Device
  selected?: boolean
  /** в лесу у ёлки есть силуэт-маска (белый фон по форме), чтобы символы не смешивались */
  masked?: boolean
  /** часть ёлки (px от верха рамки), попавшая на чёрный фон: рисуется белым */
  invertTop?: number
  className?: string
  style?: CSSProperties
}

function Lines({ size, ornaments, topper, masked }: { size: TreeSize; ornaments: string[]; topper: string | null; masked?: boolean }) {
  return (
    <>
      {treeLines(size, ornaments, topper).map((l, i) => (
        <div key={i} className="tree__line">
          {' '.repeat(l.indent)}
          <span className={masked ? 'tree__body tree__body--mask' : 'tree__body'}>{l.body}</span>
        </div>
      ))}
    </>
  )
}

/** ASCII-ёлка: рамка размером как в Figma, текст Roboto Mono 28/20 px. */
export function AsciiTree({ size, ornaments, topper, device, selected, masked, invertTop = 0, className = '', style }: Props) {
  const m = TREE_METRICS[device]
  const box = m.box[size]
  const ind = m.indicator[size]
  const textStyle: CSSProperties = { top: box.dy, fontSize: m.fontSize, lineHeight: m.lineHeight + 'px' }
  return (
    <div className={'tree ' + className} style={{ width: box.w, height: box.h, ...style }}>
      <div className="tree__text" style={textStyle} aria-hidden="true">
        <Lines size={size} ornaments={ornaments} topper={topper} masked={masked} />
      </div>
      {invertTop > 0 && (
        <div className="tree__text tree__text--inverse" style={{ ...textStyle, clipPath: 'inset(0 0 calc(100% - ' + (invertTop - box.dy) + 'px) 0)' }} aria-hidden="true">
          <Lines size={size} ornaments={ornaments} topper={topper} masked={masked} />
        </div>
      )}
      {selected && <span className="tree__indicator" style={{ left: ind.x, top: ind.y, width: ind.w }} />}
    </div>
  )
}
