import type { ButtonHTMLAttributes } from 'react'
import type { AccentKey } from '../types'
import { accentHex } from '../config/design'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  char: string
  selected?: boolean
  colour?: AccentKey | null
  label: string
}

/** Кнопка украшения/верхушки/цвета: «[x]», состояние Click/выбор — «<x>». */
export function OrnamentButton({ char, selected = false, colour = null, label, className = '', ...rest }: Props) {
  return (
    <span className="orn-cell">
      <button
        type="button"
        className={'orn' + (selected ? ' is-selected' : '') + (className ? ' ' + className : '')}
        aria-label={label}
        aria-pressed={selected}
        {...rest}
      >
        <span className="orn__char" style={colour ? { color: accentHex(colour) } : undefined}>
          {char === ' ' ? '\u00a0' : char}
        </span>
      </button>
    </span>
  )
}
