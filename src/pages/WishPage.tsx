import type { RefObject } from 'react'
import type { AccentKey, Device, TreeDraft } from '../types'
import { Button } from '../components/Button'
import { InputField } from '../components/InputField'
import { OrnamentButton } from '../components/OrnamentButton'
import { COPY } from '../config/copy'
import { ACCENTS, accentHex } from '../config/design'

type Props = {
  device: Device
  draft: TreeDraft
  onWish: (v: string) => void
  onColor: (c: AccentKey) => void
  onDone: () => void
  onHelp: () => void
  inputRef?: RefObject<HTMLInputElement | null>
}

export function WishPage({ device, draft, onWish, onColor, onDone, onHelp, inputRef }: Props) {
  return (
    <main className="screen screen--wish">
      <Button label={COPY.done} kind="top" className="screen__tr" onClick={onDone} />
      <h1 className="screen__title">{COPY.wishTitle}</h1>
      <div className="screen__wish">
        <InputField ref={inputRef} value={draft.wish} color={draft.wishColor ? accentHex(draft.wishColor) : null} onChange={onWish} onEnter={onDone} />
      </div>
      <div className={'orn-row orn-row--colors screen__bc screen__color-row' + (device === 'mobile' ? ' orn-row--cells' : '')} role="radiogroup" aria-label="Цвет пожелания">
        {ACCENTS.map((a) => (
          <OrnamentButton key={a.key} char="✦" colour={a.key} label={'Цвет: ' + a.label} selected={draft.wishColor === a.key} onClick={() => onColor(a.key)} />
        ))}
      </div>
      <Button label={COPY.help} kind="help" className="screen__bl" aria-label="Подсказка" onClick={onHelp} />
    </main>
  )
}
