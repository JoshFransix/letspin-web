import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  window.addEventListener('resize', onChange)
  return () => window.removeEventListener('resize', onChange)
}

const snapshot = () => `${window.innerWidth}x${window.innerHeight}`

export function useViewport() {
  const [w, h] = useSyncExternalStore(subscribe, snapshot).split('x').map(Number)
  return { w, h }
}
