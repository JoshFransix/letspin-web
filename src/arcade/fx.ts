import { sound, subscribe } from './sound'

// Placeholder audio synthesised at runtime so the arcade has sound before real assets exist.
// Swapping in recorded files later only means changing what each entry in `sfx` plays.

let ctx: AudioContext | null = null
let master: GainNode
let noise: AudioBuffer

function audio(): AudioContext | null {
  if (!ctx) {
    if (typeof AudioContext === 'undefined') return null
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = sound.muted ? 0 : 0.8
    master.connect(ctx.destination)
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    subscribe(() => master.gain.setTargetAtTime(sound.muted ? 0 : 0.8, ctx!.currentTime, 0.05))
    startAmbience(ctx)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

interface ToneOptions {
  type?: OscillatorType
  gain?: number
  to?: number
  at?: number
}

function tone(freq: number, duration: number, { type = 'square', gain = 0.08, to, at = 0 }: ToneOptions = {}) {
  const context = audio()
  if (!context || sound.muted) return
  const start = context.currentTime + at
  const osc = context.createOscillator()
  const env = context.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, start)
  if (to) osc.frequency.exponentialRampToValueAtTime(to, start + duration)
  env.gain.setValueAtTime(0, start)
  env.gain.linearRampToValueAtTime(gain, start + 0.005)
  env.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(env).connect(master)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

function burst(duration: number, peak: number, centre: number, at = 0) {
  const context = audio()
  if (!context || sound.muted) return
  const start = context.currentTime + at
  const source = context.createBufferSource()
  source.buffer = noise
  source.loop = true
  const band = context.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.value = centre
  band.Q.value = 0.7
  const env = context.createGain()
  env.gain.setValueAtTime(0, start)
  env.gain.linearRampToValueAtTime(peak, start + duration * 0.15)
  env.gain.setTargetAtTime(0, start + duration * 0.55, duration * 0.25)
  source.connect(band).connect(env).connect(master)
  source.start(start)
  source.stop(start + duration * 1.6)
}

// A low, slowly swelling murmur that sits under everything while the page is open.
function startAmbience(context: AudioContext) {
  const source = context.createBufferSource()
  source.buffer = noise
  source.loop = true
  const low = context.createBiquadFilter()
  low.type = 'lowpass'
  low.frequency.value = 700
  const band = context.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.value = 380
  band.Q.value = 0.6
  const level = context.createGain()
  level.gain.value = 0.05
  const swell = context.createOscillator()
  const depth = context.createGain()
  swell.frequency.value = 0.13
  depth.gain.value = 0.02
  swell.connect(depth).connect(level.gain)
  source.connect(low).connect(band).connect(level).connect(master)
  source.start()
  swell.start()
}

export const sfx = {
  click: () => tone(660, 0.05, { gain: 0.05 }),
  press: () => tone(240, 0.09, { to: 150, gain: 0.09 }),
  move: () => tone(520, 0.04, { gain: 0.045 }),
  start: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.09, { at: i * 0.07 })),
  coin: () => {
    tone(988, 0.08, { gain: 0.07 })
    tone(1319, 0.35, { gain: 0.07, at: 0.08 })
  },
  join: () => [440, 660].forEach((f, i) => tone(f, 0.12, { type: 'triangle', gain: 0.12, at: i * 0.08 })),
  leave: () => tone(660, 0.25, { type: 'triangle', to: 300, gain: 0.1 }),
  error: () => tone(140, 0.28, { type: 'sawtooth', gain: 0.06 }),
  tick: () => tone(1400, 0.018, { gain: 0.04 }),
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i === 5 ? 0.6 : 0.12, { at: i * 0.11, gain: 0.08 })),
  lose: () => [392, 330, 262].forEach((f, i) => tone(f, 0.22, { type: 'triangle', at: i * 0.18, gain: 0.1 })),
}

export type Reaction = 'cheer' | 'hype' | 'groan'
const reactionListeners = new Set<(reaction: Reaction) => void>()

export const crowd = {
  react(reaction: Reaction) {
    if (reaction === 'cheer') {
      burst(2.4, 0.5, 1100)
      burst(2.0, 0.3, 2200, 0.1)
    }
    if (reaction === 'hype') burst(1.1, 0.25, 900)
    if (reaction === 'groan') burst(1.4, 0.3, 300)
    reactionListeners.forEach((listener) => listener(reaction))
  },
  subscribe(listener: (reaction: Reaction) => void) {
    reactionListeners.add(listener)
    return () => void reactionListeners.delete(listener)
  },
}

// Browsers keep audio locked until the first gesture, so the context is created on it.
export function unlockAudioOnGesture() {
  const unlock = () => void audio()
  window.addEventListener('pointerdown', unlock, { once: true })
  window.addEventListener('keydown', unlock, { once: true })
  return () => {
    window.removeEventListener('pointerdown', unlock)
    window.removeEventListener('keydown', unlock)
  }
}
