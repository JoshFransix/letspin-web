import { useEffect, useRef } from 'react'

type Bindings = Partial<Record<string, () => void>>

const TYPING = 'input, textarea, select, [contenteditable="true"]'

export function useKeys(bindings: Bindings, enabled = true) {
  const latest = useRef(bindings)

  useEffect(() => {
    latest.current = bindings
  })

  useEffect(() => {
    if (!enabled) return
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest(TYPING)) return
      // A focused button already handles Enter natively; firing the binding too would double up.
      if (event.key === 'Enter' && target?.closest('button, a')) return
      if (document.querySelector('[aria-modal="true"]')) return
      const run = latest.current[event.key]
      if (!run) return
      event.preventDefault()
      run()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enabled])
}
