export interface ArcadeGame {
  slug: string
  code: string
  title: string
  tagline: string
  locked: boolean
}

export const GAMES: ArcadeGame[] = [
  { slug: 'letspin', code: 'G-1', title: "Let'spin", tagline: 'Pick a room, take a podium, let the wheel decide.', locked: false },
  { slug: 'flipside', code: 'G-2', title: 'Flipside', tagline: 'Heads or tails, one on one. Coming soon.', locked: true },
  { slug: 'overdrive', code: 'G-3', title: 'Overdrive', tagline: 'Ride the multiplier. Cash out before it crashes.', locked: true },
]
