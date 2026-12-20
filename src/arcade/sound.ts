import { useSyncExternalStore } from 'react'

const KEY = 'letspin:muted'
const listeners = new Set<() => void>()
let muted = localStorage.getItem(KEY) === '1'

export const sound = {
  get muted() {
    return muted
  },
  toggle() {
    muted = !muted
    localStorage.setItem(KEY, muted ? '1' : '0')
    listeners.forEach((listener) => listener())
  },
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useMuted() {
  return useSyncExternalStore(subscribe, () => muted)
}
