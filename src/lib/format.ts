import { formatEther } from 'viem'

export function eth(wei: string | bigint, digits = 4): string {
  const value = Number(formatEther(BigInt(wei)))
  return value.toLocaleString('en-US', { maximumFractionDigits: digits })
}

export function shortAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function displayName(nickname: string | null | undefined, address: string): string {
  return nickname && nickname !== 'Anonymous' ? nickname : shortAddress(address)
}

const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['day', 86_400],
  ['hour', 3_600],
  ['minute', 60],
]

export function timeAgo(iso: string, now = Date.now()): string {
  const seconds = Math.round((new Date(iso).getTime() - now) / 1000)
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return relative.format(Math.round(seconds / size), unit)
  }
  return 'just now'
}

export const etherscan = {
  tx: (hash: string) => `https://sepolia.etherscan.io/tx/${hash}`,
  address: (address: string) => `https://sepolia.etherscan.io/address/${address}`,
}
