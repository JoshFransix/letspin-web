const LABELS: Record<number, string> = {
  2: 'Head to head',
  3: 'Three way',
  5: 'Five stack',
  10: 'Full table',
}

// Matches REFUND_AFTER in the contract, which is also when Chainlink drops an unanswered request.
const REFUND_AFTER_MS = 24 * 60 * 60_000
const SLOW_AFTER_MS = 10 * 60_000

type DrawTiming = { phase: string; startedAt: string | null }

function drawStarted(room: DrawTiming): number | null {
  return room.phase === 'spinning' && room.startedAt !== null ? new Date(room.startedAt).getTime() : null
}

export function refundOpensAt(room: DrawTiming): number | null {
  const started = drawStarted(room)
  return started === null ? null : started + REFUND_AFTER_MS
}

export function isStalled(room: DrawTiming, now = Date.now()): boolean {
  const opensAt = refundOpensAt(room)
  return opensAt !== null && now >= opensAt
}

export function isSlow(room: DrawTiming, now = Date.now()): boolean {
  const started = drawStarted(room)
  return started !== null && now - started >= SLOW_AFTER_MS
}

export function roomLabel(size: number): string {
  return LABELS[size] ?? `${size} seats`
}

export function payoutFor(betAmount: string, size: number): bigint {
  return (BigInt(betAmount) * BigInt(size) * 9n) / 10n
}

const LAST_CHARACTER_KEY = 'letspin:character'

export function lastCharacter(): number | null {
  const stored = localStorage.getItem(LAST_CHARACTER_KEY)
  const id = stored === null ? NaN : Number(stored)
  return Number.isInteger(id) && id >= 0 && id <= 9 ? id : null
}

export function rememberCharacter(id: number) {
  localStorage.setItem(LAST_CHARACTER_KEY, String(id))
}
