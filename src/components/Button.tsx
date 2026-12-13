import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  version?: 'dark' | 'light'
  /** вариант по контексту макета: обычная / верхняя кнопка шага / кнопка помощи */
  kind?: 'default' | 'top' | 'help'
}

/** Кнопка-текст из Figma: «[ label ]», Dark — белая подложка/чёрный текст, Light — прозрачная/белый текст. */
export function Button({ label, version = 'dark', kind = 'default', className = '', ...rest }: Props) {
  return (
    <button type="button" className={'btn btn--' + version + ' btn--' + kind + (className ? ' ' + className : '')} {...rest}>
      [ {label} ]
    </button>
  )
}
