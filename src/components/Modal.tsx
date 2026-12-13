import { useEffect, useRef } from 'react'
import { Button } from './Button'

type Props = { text: string; onClose: () => void }

/** Подсказка (Modal / Responsive): чёрный блок, белый текст, «[ Понятно ]» и крестик. */
export function Modal({ text, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    ref.current?.querySelector<HTMLButtonElement>('.modal__ok')?.focus({ preventScroll: true })
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="modal-layer" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Подсказка" ref={ref}>
        <p className="modal__text">{text}</p>
        <Button label="Понятно" className="modal__ok" onClick={onClose} />
        <button type="button" className="modal__close" aria-label="Закрыть подсказку" onClick={onClose}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
