import { manifest } from '../scene/art'

const sheets = import.meta.glob<string>('../assets/scene/{char,avatar}-*.webp', { eager: true, import: 'default' })
const url = (file: string) => sheets[`../assets/scene/${file}.webp`]

const COLORS = ['#3ec8ff', '#9b5cff', '#ff7a5c', '#ff4fd8', '#d65cff', '#ffb020', '#ff9a3c', '#3cf08a', '#f4f0ff', '#ffd23f']

export interface Pose {
  src: string
  frameW: number
  frameH: number
}

export interface Fighter {
  id: number
  name: string
  color: string
  idle: Pose
  win: Pose
  avatar: string
}

// Character ids are stored on-chain, so this order is fixed: 0 through 9.
export const ROSTER: Fighter[] = manifest.characters.map((entry) => ({
  id: entry.id,
  name: entry.name.charAt(0).toUpperCase() + entry.name.slice(1),
  color: COLORS[entry.id],
  idle: { src: url(`char-${entry.name}-idle`), ...entry.idle },
  win: { src: url(`char-${entry.name}-win`), ...entry.win },
  avatar: url(`avatar-${entry.name}`),
}))

export function fighter(id: number): Fighter {
  return ROSTER[id] ?? ROSTER[0]
}
