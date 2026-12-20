// Character ids are stored on-chain, so this order is fixed: 0 through 9.
export const ROSTER = [
  { name: 'Volt', color: '#3ec8ff' },
  { name: 'Hex', color: '#b8329e' },
  { name: 'Brick', color: '#ffb020' },
  { name: 'Nova', color: '#ff4fd8' },
  { name: 'Jinx', color: '#3cf08a' },
  { name: 'Koi', color: '#ff7a5c' },
  { name: 'Rust', color: '#b86e00' },
  { name: 'Mamba', color: '#1e9e58' },
  { name: 'Glitch', color: '#7a2fc0' },
  { name: 'Duke', color: '#f4f0ff' },
] as const

export function fighter(id: number) {
  return ROSTER[id] ?? ROSTER[0]
}
