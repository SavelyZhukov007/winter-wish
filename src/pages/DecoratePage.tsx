import type { Device, TreeDraft } from '../types'
import { AsciiTree } from '../components/AsciiTree'
import { Button } from '../components/Button'
import { OrnamentButton } from '../components/OrnamentButton'
import { COPY } from '../config/copy'
import { ORNAMENTS, TREE_CAPACITY } from '../config/tree'

type Props = {
  device: Device
  draft: TreeDraft
  onAdd: (c: string) => void
  onDelete: () => void
  onClear: () => void
  onDone: () => void
  onHelp: () => void
}

const NAMES: Record<string, string> = { '#': 'решётка', o: 'шарик o', '.': 'точка', '*': 'звёздочка', '•': 'бусина', ' ': 'пробел' }

export function DecoratePage({ device, draft, onAdd, onDelete, onClear, onDone, onHelp }: Props) {
  const size = draft.size ?? 'large'
  const cap = TREE_CAPACITY[size]
  const count = Math.min(draft.ornaments.length, cap)
  const full = count >= cap
  return (
    <main className="screen screen--decorate">
      <Button label={COPY.clear} kind="top" className="screen__tl" onClick={onClear} disabled={count === 0} />
      <Button label={COPY.done} kind="top" className="screen__tr" onClick={onDone} />
      <h1 className="screen__title">{COPY.decorateTitle}</h1>
      <div className="screen__stage">
        <AsciiTree size={size} ornaments={draft.ornaments} topper={null} device={device} />
      </div>
      <p className="visually-hidden" aria-live="polite">{count} из {cap}</p>
      <div className={'orn-row screen__bc screen__orn-row' + (device !== 'desktop' ? ' orn-row--cells' : '')}>
        {ORNAMENTS.map((c) => (
          <OrnamentButton key={c} char={c} label={'Добавить: ' + NAMES[c]} disabled={full} onClick={() => onAdd(c)} />
        ))}
      </div>
      <Button label={COPY.help} kind="help" className="screen__bl" aria-label="Подсказка" onClick={onHelp} />
      {device === 'tablet' && <Button label={COPY.del} className="screen__br" onClick={onDelete} disabled={count === 0} />}
      {device === 'mobile' &&
        (full ? <Button label={COPY.next} className="screen__br" onClick={onDone} />
              : <Button label={COPY.del} className="screen__br" onClick={onDelete} disabled={count === 0} />)}
    </main>
  )
}
