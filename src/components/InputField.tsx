import { forwardRef } from 'react'
import { WISH_MAX } from '../config/tree'
import { graphemeCount } from '../utils/graphemes'

type Props = {
  value: string
  color: string | null
  onChange: (v: string) => void
  onEnter?: () => void
}

/** Поле пожелания: строка из 27 «_», вводимый текст поверх неё, счётчик N/27. */
export const InputField = forwardRef<HTMLInputElement, Props>(function InputField({ value, color, onChange, onEnter }, ref) {
  const count = graphemeCount(value)
  const rest = Math.max(0, WISH_MAX - count)
  return (
    <div className="wish-field">
      <label className="wish-field__line" style={color ? { color } : undefined}>
        <span className="wish-field__under" aria-hidden="true">
          <span className="wish-field__ghost">{value}</span>
          {'_'.repeat(rest)}
        </span>
        <input
          ref={ref}
          className="wish-field__input"
          value={value}
          aria-label="Пожелание, до 27 символов"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="done"
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') onEnter?.() }}
        />
      </label>
      <div className="wish-field__counter" aria-live="polite">{count}/{WISH_MAX}</div>
    </div>
  )
})
