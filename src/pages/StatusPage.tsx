import type { ReactNode } from 'react'
import type { Device } from '../types'
import { Button } from '../components/Button'
import { Header } from '../components/Header'
import { COPY } from '../config/copy'

type Props = { kind: 'success' | 'error' | 'offline'; device: Device; onAction: () => void; headerRight?: ReactNode; busy?: boolean }

export function StatusPage({ kind, device, onAction, headerRight, busy }: Props) {
  const mobile = device === 'mobile'
  const text =
    kind === 'success' ? COPY.saved
      : kind === 'error' ? (mobile ? COPY.saveErrorMobile : COPY.saveError)
      : mobile ? COPY.offlineMobile : COPY.offline
  const action = kind === 'success' ? COPY.toTree : kind === 'error' ? COPY.retry : COPY.retryOffline
  const showHeader = !(mobile && kind === 'offline')
  return (
    <main className={'status status--' + kind}>
      {showHeader && <Header device={device} right={headerRight} />}
      <div className="status__box" role={kind === 'success' ? 'status' : 'alert'}>
        <p className="status__text">{text}</p>
        <Button label={action} onClick={onAction} disabled={busy} />
      </div>
    </main>
  )
}
