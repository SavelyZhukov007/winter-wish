/**
 * Звук: процедурная фоновая мелодия на Web Audio (колокольчики, «Jingle Bells» — общественное достояние)
 * и короткие эффекты. Старт только после первого жеста пользователя (правила автовоспроизведения).
 * Если в public/audio/ лежит свой файл и он указан в public/audio/sources.json — он используется вместо синтеза.
 */
const asset = (p: string) => import.meta.env.BASE_URL + p
type Note = [number, number] // [midi | 0 = пауза, длительность в долях]
const M = (n: string) => ({ C: 60, D: 62, E: 64, F: 65, G: 67, A: 69, B: 71 } as Record<string, number>)[n[0]] + 12 * (Number(n.slice(1)) - 4)
const MELODY: Note[] = [
  ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2], ['_', 4],
].map(([n, d]) => [n === '_' ? 0 : M(n as string), d as number])
const BEAT = 0.3

class AudioEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private musicGain: GainNode | null = null
  private timer: number | undefined
  private nextTime = 0
  private idx = 0
  private file: HTMLAudioElement | null = null
  private probed = false
  enabled = true
  unlocked = false

  private ensure(): AudioContext | null {
    if (!this.ctx) {
      const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!C) return null
      this.ctx = new C()
      this.master = this.ctx.createGain(); this.master.gain.value = 0.5; this.master.connect(this.ctx.destination)
      this.musicGain = this.ctx.createGain(); this.musicGain.gain.value = 0.12; this.musicGain.connect(this.master)
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  /** Вызывается на первом жесте пользователя. */
  unlock() {
    if (this.unlocked) return
    this.unlocked = true
    if (this.enabled) void this.startMusic()
  }

  setEnabled(on: boolean) {
    this.enabled = on
    if (!on) this.stopMusic()
    else if (this.unlocked) void this.startMusic()
  }

  private bell(freq: number, t: number, dur: number, gain: number, dest?: AudioNode) {
    const ctx = this.ctx!
    for (const [mult, g] of [[1, 1], [2, 0.35], [3.01, 0.12]] as const) {
      const o = ctx.createOscillator(); const v = ctx.createGain()
      o.type = 'sine'; o.frequency.value = freq * mult
      v.gain.setValueAtTime(0.0001, t)
      v.gain.exponentialRampToValueAtTime(gain * g, t + 0.01)
      v.gain.exponentialRampToValueAtTime(0.0001, t + dur)
      o.connect(v); v.connect(dest ?? this.master!); o.start(t); o.stop(t + dur + 0.05)
    }
  }
  private hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12)

  private async probeFile(): Promise<HTMLAudioElement | null> {
    if (this.probed) return this.file
    this.probed = true
    // список пользовательских файлов — в public/audio/sources.json (без 404-запросов к отсутствующим файлам)
    let names: string[] = []
    try {
      const m = await fetch(asset('audio/sources.json'))
      if (m.ok && (m.headers.get('content-type') ?? '').includes('json')) {
        const j = (await m.json()) as { background?: unknown }
        if (Array.isArray(j.background)) names = j.background.filter((n): n is string => typeof n === 'string')
      }
    } catch { /* нет манифеста — синтез */ }
    for (const name of names) {
      try {
        const r = await fetch(asset('audio/' + name), { method: 'HEAD' })
        if (r.ok && (r.headers.get('content-type') ?? '').startsWith('audio')) {
          const a = new Audio(asset('audio/' + name)); a.loop = true; a.volume = 0.3
          this.file = a; return a
        }
      } catch { /* нет файла — синтез */ }
    }
    return null
  }

  private async startMusic() {
    const file = await this.probeFile()
    if (!this.enabled) return
    if (file) { void file.play().catch(() => {}); return }
    const ctx = this.ensure(); if (!ctx || this.timer !== undefined) return
    this.nextTime = ctx.currentTime + 0.1
    this.timer = window.setInterval(() => {
      while (this.nextTime < ctx.currentTime + 0.6) {
        const [n, d] = MELODY[this.idx]
        if (n) this.bell(this.hz(n), this.nextTime, Math.max(0.6, d * BEAT * 1.6), 0.5, this.musicGain!)
        this.nextTime += d * BEAT
        this.idx = (this.idx + 1) % MELODY.length
      }
    }, 150)
  }
  private stopMusic() {
    if (this.timer !== undefined) { clearInterval(this.timer); this.timer = undefined }
    this.file?.pause()
  }

  private fx(fn: (ctx: AudioContext, t: number) => void) {
    if (!this.enabled) return
    const ctx = this.ensure(); if (!ctx) return
    fn(ctx, ctx.currentTime)
  }
  click() {
    this.fx((ctx, t) => {
      const o = ctx.createOscillator(); const v = ctx.createGain()
      o.type = 'square'; o.frequency.value = 1400
      v.gain.setValueAtTime(0.06, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.04)
      o.connect(v); v.connect(this.master!); o.start(t); o.stop(t + 0.05)
    })
  }
  place() { this.fx((_c, t) => this.bell(this.hz(81 + Math.floor(Math.random() * 3) * 2), t, 0.5, 0.25)) }
  remove() {
    this.fx((ctx, t) => {
      const o = ctx.createOscillator(); const v = ctx.createGain()
      o.type = 'triangle'; o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(180, t + 0.12)
      v.gain.setValueAtTime(0.15, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.14)
      o.connect(v); v.connect(this.master!); o.start(t); o.stop(t + 0.16)
    })
  }
  publish() { this.fx((_c, t) => [72, 76, 79, 84].forEach((n, i) => this.bell(this.hz(n), t + i * 0.12, 1.2, 0.3))) }
}

export const audio = new AudioEngine()
