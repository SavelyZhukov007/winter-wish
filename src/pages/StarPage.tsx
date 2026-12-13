import type { Device, TreeDraft } from '../types'
import { AsciiTree } from '../components/AsciiTree'
import { Button } from '../components/Button'
import { OrnamentButton } from '../components/OrnamentButton'
import { COPY } from '../config/copy'
import { TOPPERS } from '../config/tree'

type Props = { device: Device; draft: TreeDraft; onTopper: (c: string) => void; onClear: () => void; onDone: () => void; onHelp: () => void }

const NAMES: Record<string, string> = { '✦': 'звезда', '•': 'бусина', '*': 'звёздочка', '§': 'параграф', ' ': 'пусто' }

export function StarPage({ device, draft, onTopper, onClear, onDone, onHelp }: Props) {
  const size = draft.size ?? 'large'
  return (
    <main className="screen screen--star">
      <Button label={COPY.clear} kind="top" className="screen__tl" onClick={onClear} disabled={draft.topper === null} />
      <Button label={COPY.done} kind="top" className="screen__tr" onClick={onDone} />
      <h1 className="screen__title">{COPY.starTitle}</h1>
      <div className="screen__stage">
        <AsciiTree size={size} ornaments={draft.ornaments} topper={draft.topper} device={device} />
      </div>
      <div className={'orn-row screen__bc screen__top-row' + (device !== 'desktop' ? ' orn-row--cells' : '')} role="radiogroup" aria-label="Верхушка">
        {TOPPERS.map((c) => (
          <OrnamentButton key={c} char={c} label={'Верхушка: ' + NAMES[c]} selected={draft.topper === c} onClick={() => onTopper(c)} />
        ))}
      </div>
      <Button label={COPY.help} kind="help" className="screen__bl" aria-label="Подсказка" onClick={onHelp} />
    </main>
  )
}
