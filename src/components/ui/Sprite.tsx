import type { CSSProperties } from 'react'
import type { Strip } from '../../game/characters'

interface SpriteProps {
  strip: Strip
  scale?: number
  fps?: number
  paused?: boolean
  className?: string
}

export function Sprite({ strip, scale = 3, fps = 8, paused = false, className = '' }: SpriteProps) {
  const style = {
    width: strip.frameWidth * scale,
    height: strip.frameHeight * scale,
    backgroundImage: `url(${strip.src})`,
    '--frames': strip.frames,
    '--duration': `${strip.frames / fps}s`,
    animationPlayState: paused ? 'paused' : undefined,
  } as CSSProperties

  return <div role="presentation" className={`sprite ${className}`} style={style} />
}
