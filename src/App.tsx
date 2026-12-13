import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { AccentKey, PublishedTree, Step, TreeDraft, TreeSize } from './types'
import { useDevice, useViewportWidth } from './hooks/useDevice'
import { Button } from './components/Button'
import { Modal } from './components/Modal'
import { COPY, TOOLTIPS } from './config/copy'
import { ORNAMENTS, TREE_CAPACITY, WISH_MAX } from './config/tree'
import { HomePage } from './pages/HomePage'
import { SizePage } from './pages/SizePage'
import { DecoratePage } from './pages/DecoratePage'
import { StarPage } from './pages/StarPage'
import { WishPage } from './pages/WishPage'
import { StatusPage } from './pages/StatusPage'
import { OfflineError, canEdit, clearDraft, loadDraft, loadForest, loadSound, publishTree, saveDraft, saveSound } from './services/storage'
import { audio } from './services/audio'
import { forestHeight } from './utils/forest'
import { graphemeCount } from './utils/graphemes'
import { uid } from './utils/rng'

const STEPS: Step[] = ['home', 'size', 'decorate', 'star', 'wish', 'success', 'error', 'offline']
const BUILDER: Step[] = ['size', 'decorate', 'star', 'wish']
const newDraft = (): TreeDraft => ({ id: uid(), size: null, ornaments: [], topper: null, wish: '', wishColor: null, editingId: null })
const params = () => new URLSearchParams(location.search)

function initialStep(): Step {
  const st = (history.state as { step?: Step } | null)?.step
  if (st && STEPS.includes(st)) return st
  const s = params().get('screen') as Step | null
  return s && STEPS.includes(s) ? s : 'home'
}

export default function App() {
  const device = useDevice()
  const vw = useViewportWidth()
  const [step, setStep] = useState<Step>(initialStep)
  const [draft, setDraft] = useState<TreeDraft>(() => loadDraft() ?? newDraft())
  const [forest, setForest] = useState<PublishedTree[]>([])
  const [tip, setTip] = useState<string | null>(null)
  const [active, setActive] = useState<string | null>(() => params().get('tree'))
  const [scrollTo, setScrollTo] = useState<string | null>(() => params().get('tree'))
  const [sound, setSound] = useState(loadSound)
  const [busy, setBusy] = useState(false)
  const [lastId, setLastId] = useState<string | null>(null)
  const draftRef = useRef(draft)
  draftRef.current = draft

  // --- навигация через history: системная «Назад» не теряет черновик ---
  useEffect(() => {
    history.replaceState({ step }, '')
    const onPop = (e: PopStateEvent) => { setTip(null); setStep(((e.state as { step?: Step } | null)?.step) ?? 'home') }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const go = useCallback((s: Step, url?: string) => {
    setTip(null)
    history.pushState({ step: s }, '', url ?? location.pathname + location.search)
    setStep(s)
    window.scrollTo(0, 0)
  }, [])

  // шаг конструктора без выбранного размера → экран размера
  useEffect(() => {
    if (step !== 'size' && BUILDER.includes(step) && !draft.size) { history.replaceState({ step: 'size' }, ''); setStep('size') }
  }, [step, draft.size])

  // --- автосохранение черновика ---
  useEffect(() => { saveDraft(draft) }, [draft])

  // --- лес + вход в редактирование по ?tree=<id>&edit=1 (только создатель) ---
  useEffect(() => {
    void loadForest().then((f) => {
      setForest(f)
      const p = params()
      const id = p.get('tree')
      if (id && p.get('edit') === '1') {
        const t = f.find((x) => x.id === id)
        history.replaceState({ step: 'home' }, '', location.pathname + '?tree=' + id)
        if (canEdit(t) && t) {
          setDraft({ id: uid(), editingId: t.id, size: t.size, ornaments: t.ornaments, topper: t.topper, wish: t.wish, wishColor: t.wishColor })
          go('size')
        }
      }
    })
  }, [go])

  // --- звук: старт после первого жеста; щелчок на кнопках ---
  useEffect(() => { audio.setEnabled(sound); saveSound(sound) }, [sound])
  useEffect(() => {
    const unlock = () => audio.unlock()
    const click = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest('button')
      if (b && !b.classList.contains('orn') && !b.closest('.orn-row') && !b.classList.contains('forest-tree')) audio.click()
    }
    window.addEventListener('pointerdown', unlock, { once: true })
    window.addEventListener('keydown', unlock, { once: true })
    document.addEventListener('click', click, true)
    return () => { window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock); document.removeEventListener('click', click, true) }
  }, [])

  const size: TreeSize = draft.size ?? 'large'
  const cap = TREE_CAPACITY[size]
  const update = (p: Partial<TreeDraft>) => setDraft((d) => ({ ...d, ...p }))
  const addOrnament = useCallback((c: string) => {
    const d = draftRef.current
    if (!d.size || d.ornaments.length >= TREE_CAPACITY[d.size]) return
    audio.place()
    setDraft({ ...d, ornaments: [...d.ornaments, c] })
  }, [])
  const removeOrnament = useCallback(() => {
    const d = draftRef.current
    if (!d.ornaments.length) return
    audio.remove()
    setDraft({ ...d, ornaments: d.ornaments.slice(0, -1) })
  }, [])

  // клавиатура на шаге украшения: Backspace/Delete — удалить последний, символы — добавить
  useEffect(() => {
    if (step !== 'decorate') return
    const onKey = (e: KeyboardEvent) => {
      if (tip || (e.target as HTMLElement).tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); removeOrnament() }
      else if (e.key !== ' ' && (ORNAMENTS as readonly string[]).includes(e.key)) { e.preventDefault(); addOrnament(e.key) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step, tip, addOrnament, removeOrnament])

  const publish = async () => {
    setBusy(true)
    try {
      const t = await publishTree(draftRef.current)
      audio.publish()
      setForest(await loadForest())
      setLastId(t.id)
      clearDraft()
      setDraft(newDraft())
      go('success')
    } catch (e) {
      go(e instanceof OfflineError ? 'offline' : 'error')
    } finally {
      setBusy(false)
    }
  }

  const startNew = () => {
    // незаконченный черновик сохраняется; если это было редактирование — начинаем новую ёлку
    if (draft.editingId) setDraft(newDraft())
    go('size')
  }
  const toTree = () => {
    const id = lastId
    setActive(id); setScrollTo(id)
    go('home', id ? location.pathname + '?tree=' + id : location.pathname)
  }

  const help = (t: string) => () => setTip((cur) => (cur ? null : t))
  const headerRight = (
    <>
      <button type="button" className="btn btn--light btn--help btn--sound" aria-pressed={sound} aria-label="Музыка и звуки" onClick={() => setSound((s) => !s)}>
        {sound ? '< ' + COPY.sound + ' >' : '[ ' + COPY.sound + ' ]'}
      </button>
      <Button label={COPY.help} version="light" kind="help" aria-label="Подсказка" onClick={help(TOOLTIPS.home)} />
    </>
  )
  const height = useMemo(() => forestHeight(forest, device), [forest, device])

  let page
  switch (step) {
    case 'size':
      page = <SizePage device={device} size={draft.size} onSelect={(s) => update({ size: s })}
        onChoose={() => { update({ ornaments: draft.ornaments.slice(0, cap) }); go('decorate') }} onHelp={help(TOOLTIPS.size)} />
      break
    case 'decorate':
      page = <DecoratePage device={device} draft={draft} onAdd={addOrnament} onDelete={removeOrnament}
        onClear={() => { audio.remove(); update({ ornaments: [] }) }} onDone={() => go('star')} onHelp={help(TOOLTIPS.decorate)} />
      break
    case 'star':
      page = <StarPage device={device} draft={draft} onTopper={(c) => { audio.place(); update({ topper: c }) }}
        onClear={() => update({ topper: null })} onDone={() => go('wish')} onHelp={help(TOOLTIPS.star)} />
      break
    case 'wish':
      page = <WishPage device={device} draft={draft}
        onWish={(v) => { if (graphemeCount(v) <= WISH_MAX) update({ wish: v }) }}
        onColor={(c: AccentKey) => { audio.place(); update({ wishColor: c }) }}
        onDone={() => { if (!busy) void publish() }} onHelp={help(TOOLTIPS.wish)} />
      break
    case 'success':
      page = <StatusPage kind="success" device={device} headerRight={headerRight} onAction={toTree} />
      break
    case 'error':
    case 'offline':
      page = <StatusPage kind={step} device={device} headerRight={headerRight} busy={busy} onAction={() => void publish()} />
      break
    default:
      page = <HomePage device={device} viewportWidth={vw} trees={forest} height={height} activeId={active} onActivate={setActive}
        onAdd={startNew} headerRight={headerRight} scrollToId={scrollTo} />
  }
  return (
    <>
      {page}
      {tip && <Modal text={tip} onClose={() => setTip(null)} />}
    </>
  )
}
