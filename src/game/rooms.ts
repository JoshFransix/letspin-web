const LABELS: Record<number, string> = {
  2: 'Head to head',
  3: 'Three way',
  5: 'Five stack',
  10: 'Full table',
}

export const HOUSE_CUT = 0.1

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
