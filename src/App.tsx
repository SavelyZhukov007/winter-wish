import { useCallback, useState } from 'react'
import type { AccentKey, Step, TreeDraft, TreeSize } from './types'
import { useDevice, useViewportWidth } from './hooks/useDevice'
import { Button } from './components/Button'
import { Modal } from './components/Modal'
import { COPY, TOOLTIPS } from './config/copy'
import { FIGMA_DEMO_TREES } from './config/demo'
import { TREE_CAPACITY } from './config/tree'
import { HomePage } from './pages/HomePage'
import { SizePage } from './pages/SizePage'
import { DecoratePage } from './pages/DecoratePage'
import { StarPage } from './pages/StarPage'
import { WishPage } from './pages/WishPage'
import { StatusPage } from './pages/StatusPage'

/** Этап 2: оболочка — все экраны и компоненты, переходы в памяти. ?screen=<step> открывает экран сразу. */
const initialStep = (): Step => {
  const s = new URLSearchParams(location.search).get('screen') as Step | null
  return s ?? 'home'
}
const emptyDraft = (): TreeDraft => ({ id: 'draft', size: null, ornaments: [], topper: null, wish: '', wishColor: null })

export default function App() {
  const device = useDevice()
  const vw = useViewportWidth()
  const [step, setStep] = useState<Step>(initialStep)
  const [draft, setDraft] = useState<TreeDraft>(emptyDraft)
  const [tip, setTip] = useState<string | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const help = useCallback((t: string) => () => setTip((cur) => (cur ? null : t)), [])
  const size: TreeSize = draft.size ?? 'large'

  const headerRight = <Button label={COPY.help} version="light" kind="help" aria-label="Подсказка" onClick={help(TOOLTIPS.home)} />
  let page
  switch (step) {
    case 'size':
      page = <SizePage device={device} size={draft.size} onSelect={(s) => setDraft({ ...draft, size: s })} onChoose={() => setStep('decorate')} onHelp={help(TOOLTIPS.size)} />
      break
    case 'decorate':
      page = <DecoratePage device={device} draft={draft}
        onAdd={(c) => draft.ornaments.length < TREE_CAPACITY[size] && setDraft({ ...draft, ornaments: [...draft.ornaments, c] })}
        onDelete={() => setDraft({ ...draft, ornaments: draft.ornaments.slice(0, -1) })}
        onClear={() => setDraft({ ...draft, ornaments: [] })} onDone={() => setStep('star')} onHelp={help(TOOLTIPS.decorate)} />
      break
    case 'star':
      page = <StarPage device={device} draft={draft} onTopper={(c) => setDraft({ ...draft, topper: c })} onClear={() => setDraft({ ...draft, topper: null })} onDone={() => setStep('wish')} onHelp={help(TOOLTIPS.star)} />
      break
    case 'wish':
      page = <WishPage device={device} draft={draft} onWish={(v) => setDraft({ ...draft, wish: v })} onColor={(c: AccentKey) => setDraft({ ...draft, wishColor: c })} onDone={() => setStep('success')} onHelp={help(TOOLTIPS.wish)} />
      break
    case 'success':
    case 'error':
    case 'offline':
      page = <StatusPage kind={step} device={device} headerRight={headerRight} onAction={() => setStep('home')} />
      break
    default:
      page = <HomePage device={device} viewportWidth={vw} trees={FIGMA_DEMO_TREES} height={2000} activeId={active} onActivate={setActive} onAdd={() => setStep('size')} headerRight={headerRight} />
  }
  return (
    <>
      {page}
      {tip && <Modal text={tip} onClose={() => setTip(null)} />}
    </>
  )
}
