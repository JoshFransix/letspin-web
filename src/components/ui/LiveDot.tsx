import { useSyncExternalStore } from 'react'
import { live } from '../../lib/live'

export function LiveDot() {
  const connected = useSyncExternalStore(live.onStatus, live.isConnected)
  return (
    <span className="inline-flex items-center gap-2 text-xs text-muted" title={connected ? 'Live updates connected' : 'Reconnecting'}>
      <span className={`h-2 w-2 rounded-full ${connected ? 'animate-pulse-dot bg-mint text-mint/60' : 'bg-amber'}`} />
      {connected ? 'Live' : 'Reconnecting'}
    </span>
  )
}
