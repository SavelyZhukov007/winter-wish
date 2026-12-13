import { useEffect, useState } from 'react'
import type { Device } from '../types'

const detect = (): Device => {
  if (typeof window === 'undefined') return 'desktop'
  const w = window.innerWidth
  return w >= 1024 ? 'desktop' : w >= 768 ? 'tablet' : 'mobile'
}

export function useDevice(): Device {
  const [d, setD] = useState<Device>(detect)
  useEffect(() => {
    const on = () => setD(detect())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return d
}

export function useViewportWidth(): number {
  const [w, setW] = useState(() => (typeof window === 'undefined' ? 1440 : document.documentElement.clientWidth))
  useEffect(() => {
    const on = () => setW(document.documentElement.clientWidth)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return w
}
