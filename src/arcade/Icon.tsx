import type { CSSProperties } from 'react'
import { art } from '../scene/art'

export type IconName =
  | 'games'
  | 'wallet'
  | 'chain'
  | 'nickname'
  | 'faq'
  | 'docs'
  | 'leaderboard'
  | 'help'
  | 'history'
  | 'stats'
  | 'sound'
  | 'mute'
  | 'back'
  | 'lock'
  | 'undo'
  | 'trophy'
  | 'coin'
  | 'watch'
  | 'github'
  | 'x'
  | 'linkedin'
  | 'globe'

interface IconProps {
  name: IconName
  size?: number
  className?: string
  flip?: boolean
}

// Drawn as a mask so one sprite can take any text colour, hover states included.
export function Icon({ name, size = 18, className = '', flip = false }: IconProps) {
  const url = `url("${art.icons[name]}")`
  const style: CSSProperties = {
    width: size,
    height: size,
    maskImage: url,
    WebkitMaskImage: url,
    transform: flip ? 'scaleX(-1)' : undefined,
  }
  return <span aria-hidden className={`pixel-icon inline-block shrink-0 bg-current ${className}`} style={style} />
}
