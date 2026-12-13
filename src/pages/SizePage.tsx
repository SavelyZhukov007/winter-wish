import type { Device, TreeSize } from '../types'
import { AsciiTree } from '../components/AsciiTree'
import { Button } from '../components/Button'
import { COPY } from '../config/copy'
import { SIZE_LABEL, TREE_SIZES } from '../config/tree'

type Props = { device: Device; size: TreeSize | null; onSelect: (s: TreeSize) => void; onChoose: () => void; onHelp: () => void }

export function SizePage({ device, size, onSelect, onChoose, onHelp }: Props) {
  return (
    <main className="screen screen--size">
      <h1 className="screen__title">{COPY.sizeTitle}</h1>
      <div className="screen__stage">
        <div className="size-picker" role="radiogroup" aria-label={COPY.sizeTitle}>
          {TREE_SIZES.map((s) => (
            <button key={s} type="button" role="radio" aria-checked={size === s} aria-label={SIZE_LABEL[s] + ' ёлка'}
              className="size-picker__item" onClick={() => onSelect(s)}>
              <AsciiTree size={s} ornaments={[]} topper={null} device={device} selected={size === s} />
            </button>
          ))}
        </div>
      </div>
      <Button label={COPY.choose} className="screen__bc screen__choose" disabled={!size} onClick={onChoose} />
      <Button label={COPY.help} kind="help" className="screen__bl" aria-label="Подсказка" onClick={onHelp} />
    </main>
  )
}
