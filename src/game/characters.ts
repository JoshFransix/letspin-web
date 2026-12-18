const sheets = import.meta.glob<string>('../assets/characters/*.png', { eager: true, import: 'default', query: '?url' })

function sheet(key: string, kind: 'idle' | 'win' | 'avatar'): string {
  const url = sheets[`../assets/characters/${key}-${kind}.png`]
  if (!url) throw new Error(`Missing sprite ${key}-${kind}`)
  return url
}

export interface Strip {
  src: string
  frameWidth: number
  frameHeight: number
  frames: number
}

export interface Character {
  id: number
  name: string
  color: string
  idle: Strip
  win: Strip
  avatar: string
}

// Order matches the character ids the contract stores, 0 through 9.
const ROSTER: [key: string, name: string, color: string, idle: [number, number], win: [number, number]][] = [
  ['redPunk', 'Red Punk', '#ff5a3c', [19, 36], [27, 42]],
  ['cyclopsPunk', 'Cyclops', '#3ec8ff', [22, 40], [27, 46]],
  ['toplessCap', 'Topless Cap', '#ff9f1c', [23, 52], [29, 54]],
  ['redBlade', 'Red Blade', '#e8264f', [23, 41], [31, 47]],
  ['ladyPink', 'Lady Pink', '#ff4fd8', [21, 38], [25, 43]],
  ['cyberRacer', 'Cyber Racer', '#a3b1d6', [18, 38], [27, 44]],
  ['cyborg', 'Cyborg', '#9b6bff', [15, 35], [27, 41]],
  ['goldenArm', 'Golden Arm', '#ffd23f', [24, 35], [30, 42]],
  ['greenIrokez', 'Irokez', '#3cf08a', [16, 40], [27, 44]],
  ['greenSoldier', 'Soldier', '#8bbf3a', [16, 35], [27, 41]],
]

export const CHARACTERS: Character[] = ROSTER.map(([key, name, color, idle, win], id) => ({
  id,
  name,
  color,
  idle: { src: sheet(key, 'idle'), frameWidth: idle[0], frameHeight: idle[1], frames: 8 },
  win: { src: sheet(key, 'win'), frameWidth: win[0], frameHeight: win[1], frames: 6 },
  avatar: sheet(key, 'avatar'),
}))

export function character(id: number): Character {
  return CHARACTERS[id] ?? CHARACTERS[0]
}
