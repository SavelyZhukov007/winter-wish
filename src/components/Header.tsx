import type { ReactNode } from 'react'
import type { Device } from '../types'
import { HEADER_STARS } from '../config/design'

export function Logo() {
  return (
    <span className="logo" role="img" aria-label="Winter Wish">
      <span aria-hidden="true">[</span>
      <img className="logo__garland" src={import.meta.env.BASE_URL + 'assets/logo-garland.png'} alt="" draggable={false} />
      <span aria-hidden="true">]</span>
    </span>
  )
}

/** Чёрная шапка: логотип, справа кнопки; на Desktop — декор «stars». */
export function Header({ device, right }: { device: Device; right?: ReactNode }) {
  return (
    <header className="header">
      {device === 'desktop' && (
        <div className="header__stars" aria-hidden="true">
          {HEADER_STARS.map((s, i) => (
            <span key={i} className={'header__star' + (s.small ? ' header__star--small' : '')} style={{ left: s.x, top: s.y }}>{s.c}</span>
          ))}
        </div>
      )}
      <Logo />
      <div className="header__right">{right}</div>
    </header>
  )
}
